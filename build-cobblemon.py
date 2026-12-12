#!/usr/bin/env python3
"""Build website data from real Cobblemon/Minecraft/modpack archives.
Python 3.10+, stdlib only. Last archive wins per exact resource path.
Usage: python build-cobblemon.py --download 1.7.3
       python build-cobblemon.py Cobblemon.jar Minecraft.jar addon.jar datapack.zip
"""
import argparse, json, zipfile, urllib.request, tempfile, hashlib, re, io, concurrent.futures
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("archives",nargs="*")
p.add_argument("--download",metavar="VERSION")
p.add_argument("--loader",default="fabric")
p.add_argument("--pack",metavar="MODRINTH_VERSION_ID",help="Extract the published pack\x27s selected Pokemon mods and datapack overrides")
p.add_argument("--out",default="cobblemon-data.json")
a=p.parse_args()
def fetch(url):
    req=urllib.request.Request(url,headers={"User-Agent":"Gongketmon-data-builder/1.0"})
    with urllib.request.urlopen(req,timeout=120) as f:return f.read()
with tempfile.TemporaryDirectory() as temp:
    archives=list(a.archives)
    if a.download:
        versions=json.loads(fetch("https://api.modrinth.com/v2/project/cobblemon/version"))
        matches=[v for v in versions if a.loader in v["loaders"] and (v["version_number"]==a.download or v["version_number"].startswith(a.download+"+"))]
        if not matches:raise SystemExit("No matching official release for "+a.download)
        f=next((f for f in matches[0]["files"] if f["primary"]),matches[0]["files"][0])
        target=Path(temp)/f["filename"]
        target.write_bytes(fetch(f["url"]))
        import hashlib
        if hashlib.sha512(target.read_bytes()).hexdigest()!=f["hashes"]["sha512"]:raise SystemExit("SHA512 mismatch")
        archives.insert(0,str(target))
    if a.pack:
        meta=json.loads(fetch("https://api.modrinth.com/v2/version/"+a.pack))
        mf=next(f for f in meta["files"] if f["filename"].endswith(".mrpack"))
        payload=fetch(mf["url"])
        if hashlib.sha512(payload).hexdigest()!=mf["hashes"]["sha512"]:raise SystemExit("Modpack checksum mismatch")
        with zipfile.ZipFile(io.BytesIO(payload)) as pack:
            manifest=json.loads(pack.read("modrinth.index.json"))
            # Only Pokemon-related mods and data/resource packs; never execute mods.
            pattern=re.compile(r"cobblemon(?!-fabric)|mega.?showdown|allthemons|legendary.?monuments|lumymon|pokeloot|morecobblemon|cobbleverse|tmcraft|cobbreeding|raid.?dens",re.I)
            files=[f for f in manifest["files"] if f["path"].lower().endswith((".jar",".zip")) and pattern.search(f["path"]) and "do not enable" not in f["path"].lower() and not re.search(r"cobblemon[-_]fabric[-_]1\\.7\\.3",f["path"],re.I)]
            def get_entry(entry):
                dest=Path(temp)/Path(entry["path"]).name
                err=None
                for url in entry["downloads"]:
                    try:
                        content=fetch(url)
                        if hashlib.sha512(content).hexdigest()!=entry["hashes"]["sha512"]:raise ValueError("Checksum mismatch")
                        dest.write_bytes(content)
                        return str(dest)
                    except Exception as e:err=e
                raise RuntimeError(str(entry["path"])+": "+str(err))
            with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
                archives.extend(pool.map(get_entry,files))
            # Scan nested datapack/resourcepack ZIPs in overrides; flatten loose data/ assets/ trees.
            loose=Path(temp)/"modpack-overrides.zip"
            with zipfile.ZipFile(loose,"w",zipfile.ZIP_DEFLATED) as out:
                for i,n in enumerate(pack.namelist()):
                    if not n.startswith(("overrides/","server-overrides/","client-overrides/")) or "do not enable" in n.lower():continue
                    if n.lower().endswith(".zip") and re.search(r"data.?pack|resource.?pack|global.?pack|cobbleverse|allthemons",n,re.I):
                        b=pack.read(n)
                        if zipfile.is_zipfile(io.BytesIO(b)):
                            dest=Path(temp)/(str(i)+"_"+Path(n).name);dest.write_bytes(b);archives.append(str(dest))
                    if n.endswith(".json"):
                        m=re.search(r"(?:^|/)((?:data|assets)/[^/]+/.+\\.json)$",n)
                        if m:out.writestr(m.group(1),pack.read(n))
            archives.append(str(loose))
            print("Pack selected:",[f["path"] for f in files])
    if not archives:raise SystemExit("Provide JAR/ZIP or --download VERSION")
    data={k:{} for k in ("species","spawns","recipes","items","lang","forms","tags","presets","loot","cooking","worldgen","mechanics","seasonings","raid","held_items","features","fossils")}
    data["sources"]=[]
    for archive in archives:
        with zipfile.ZipFile(archive) as z:
            data["sources"].append(Path(archive).name)
            for n in z.namelist():
                q=n.split("/")
                if len(q)<4 or not n.endswith(".json"):continue
                if q[0]=="data":
                    group={"species":"species","species_additions":"forms","spawn_pool_world":"spawns","spawn_detail_presets":"presets","recipe":"recipes","recipes":"recipes","tags":"tags","loot_table":"loot","loot_tables":"loot","cooking":"cooking","cooking_pot":"cooking","worldgen":"worldgen","campfire_pot":"cooking","cooking_pot_recipe":"cooking","mechanics":"mechanics","seasonings":"seasonings","held_items":"held_items","species_features":"features","species_feature_assignments":"features","global_species_features":"features","fossils":"fossils","raids":"raid","raid_bosses":"raid","bosses":"raid","raid_dens":"raid"}.get(q[2])
                elif q[0]=="assets":
                    group="lang" if q[2]=="lang" and q[-1] in ("ko_kr.json","en_us.json") else "items" if q[2] in ("items","models") and (q[2]=="items" or q[3]=="item") else None
                else:group=None
                if not group:continue
                key=q[1]+":"+("/".join(q[2:] if group in ("worldgen","items","tags","cooking") else q[3:]))
                try:
                    value=json.loads(z.read(n))
                    if group=="lang" and isinstance(value,dict):data[group].setdefault(key,{}).update(value)
                    else:data[group][key]=value
                except (ValueError,UnicodeError):continue
    if not data["species"]:raise SystemExit("No species data found; check Cobblemon archive")
    if a.download and (not data["spawns"] or not data["recipes"]):raise SystemExit("Official archive missing expected spawn/recipe data; inspect before publishing")
    if a.pack:data["pack_version_id"]=a.pack
    Path(a.out).write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    print({k:len(v) for k,v in data.items()})
