import glob

MARCAS = ("Ã", "â€", "Â", "Æ", "†", "™", "¢")

def arreglar(t):
    for _ in range(8):
        if not any(m in t for m in MARCAS):
            break
        try:
            t = t.encode("cp1252").decode("utf-8")
        except Exception:
            break
    return t

for f in glob.glob("**/*.html", recursive=True):
    original = open(f, encoding="utf-8").read()
    nuevo = arreglar(original)
    if nuevo != original:
        open(f, "w", encoding="utf-8").write(nuevo)
        print("Reparado:", f)