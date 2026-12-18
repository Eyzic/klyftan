"""Generate matching PNG shortcuts without external dependencies."""
import pathlib, struct, zlib
P=[(43,40),(66,40),(66,88),(104,40),(133,40),(88,92),(137,147),(106,147),(66,102),(66,147),(43,147)]
def inside(x,y):
    result=False
    for (a,b),(c,d) in zip(P,P[1:]+P[:1]):
        if (b>y)!=(d>y) and x<(c-a)*(y-b)/(d-b)+a: result=not result
    return result
def color(x,y):
    if 139<=x<160 and 126<=y<147: return (211,76,76)
    if inside(x,y): return (247,243,233)
    return (36,34,30)
def chunk(t,b):
    return struct.pack('>I',len(b))+t+b+struct.pack('>I',zlib.crc32(t+b)&0xffffffff)
for n in (180,192,512):
    raw=bytearray()
    for y in range(n):
        raw.append(0)
        for x in range(n):
            pixels=[color((x+dx)*192/n,(y+dy)*192/n) for dx in (.25,.75) for dy in (.25,.75)]
            raw.extend(sum(p[c] for p in pixels)//4 for c in range(3))
    png=b'\x89PNG\r\n\x1a\n'+chunk(b'IHDR',struct.pack('>IIBBBBB',n,n,8,2,0,0,0))+chunk(b'IDAT',zlib.compress(raw))+chunk(b'IEND',b'')
    pathlib.Path('_site',f'icon-{n}.png').write_bytes(png)
