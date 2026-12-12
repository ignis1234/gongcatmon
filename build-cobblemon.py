#!/usr/bin/env python3
"""Build website data from real Cobblemon/Minecraft/modpack archives.
Python 3.10+, stdlib only. Last archive wins per exact resource path.
Usage: python build-cobblemon.py --download 1.7.3
       python build-cobblemon.py Cobblemon.jar Minecraft.jar addon.jar datapack.zip
"""
import argparse, json, zipfile, urllib.request, tempfile
from pathlib import Path
p=argparse.ArgumentParser()
p.add_argument("archives",nargs="*")
p.add_argument("--download",metavar="VERSION")
p.add_argument("--loader",default="fabric")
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
    if not archives:raise SystemExit("Provide JAR/ZIP or --download VERSION")
    data={k:{} for k in ("species","spawns","recipes","items","lang","forms","tags","presets","loot","cooking","worldgen")}
    data["sources"]=[]
    for archive in archives:
        with zipfile.ZipFile(archive) as z:
            data["sources"].append(Path(archive).name)
            for n in z.namelist():
                q=n.split("/")
                if len(q)<4 or not n.endswith(".json"):continue
                if q[0]=="data":
                    group={"species":"species","species_additions":"forms","spawn_pool_world":"spawns","spawn_detail_presets":"presets","recipe":"recipes","recipes":"recipes","tags":"tags","loot_table":"loot","loot_tables":"loot","cooking":"cooking","cooking_pot":"cooking","worldgen":"worldgen","campfire_pot":"cooking","cooking_pot_recipe":"cooking"}.get(q[2])
                elif q[0]=="assets":
                    group="lang" if q[2]=="lang" and q[-1] in ("ko_kr.json","en_us.json") else "items" if q[2] in ("items","models") and (q[2]=="items" or q[3]=="item") else None
                else:group=None
                if not group:continue
                key=q[1]+":"+("/".join(q[2:] if group in ("worldgen","items","tags","cooking") else q[3:]))
                try:data[group][key]=json.loads(z.read(n))
                except (ValueError,UnicodeError):continue
    if not data["species"]:raise SystemExit("No species data found; check Cobblemon archive")
    if a.download and (not data["spawns"] or not data["recipes"]):raise SystemExit("Official archive missing expected spawn/recipe data; inspect before publishing")
    Path(a.out).write_text(json.dumps(data,ensure_ascii=False,separators=(",",":")),encoding="utf-8")
    print({k:len(v) for k,v in data.items()})
