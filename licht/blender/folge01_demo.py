"""WENN DAS LICHT STIRBT – Folge 1, Demo 20 s (Blender, Cycles CPU).
blender -b -P folge01_demo.py -- --out DIR [--start 1 --end 600] [--samples 24] [--scale 100]
"""
import argparse, math, random, sys
import bpy
from mathutils import Vector

argv = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
ap = argparse.ArgumentParser()
ap.add_argument("--out", default="frames")
ap.add_argument("--start", type=int, default=1)
ap.add_argument("--end", type=int, default=600)
ap.add_argument("--samples", type=int, default=24)
ap.add_argument("--scale", type=int, default=100)
ap.add_argument("--save", default="")
A = ap.parse_args(argv)
random.seed(7)

bpy.ops.wm.read_factory_settings(use_empty=True)
S = bpy.context.scene
FPS = 30
S.render.fps = FPS
S.frame_start, S.frame_end = A.start, A.end
S.render.resolution_x, S.render.resolution_y = 1080, 1920
S.render.resolution_percentage = A.scale
S.render.engine = "BLENDER_EEVEE"
E = S.eevee
E.taa_render_samples = A.samples
E.use_gtao = True; E.gtao_distance = 1.5
E.use_bloom = True; E.bloom_intensity = 0.06; E.bloom_threshold = 1.2
E.use_ssr = True; E.use_ssr_refraction = False; E.ssr_quality = 0.5
E.use_soft_shadows = True; E.shadow_cube_size = "1024"; E.shadow_cascade_size = "2048"
E.volumetric_start = 0.5; E.volumetric_end = 160; E.volumetric_tile_size = "4"; E.volumetric_samples = 40
E.use_volumetric_lights = True; E.use_volumetric_shadows = True; E.volumetric_light_clamp = 0.0
S.render.use_motion_blur = False
S.view_settings.view_transform = "AgX"
S.view_settings.look = "AgX - Medium High Contrast"
S.view_settings.exposure = 0.6
S.render.image_settings.file_format = "PNG"
S.render.filepath = f"{A.out}/f_"


def link(o):
    S.collection.objects.link(o)
    return o


def mat(name, color, rough=0.6, metal=0.0, emit=None, emit_str=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*color, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = emit_str
    return m


def box(name, size, loc, m, bevel=0.04, rot=(0, 0, 0), parent=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc, rotation=rot)
    o = bpy.context.active_object
    o.name = name
    o.scale = size
    bpy.ops.object.transform_apply(scale=True)
    if bevel:
        bm = o.modifiers.new("b", "BEVEL")
        bm.width = bevel
        bm.segments = 3
    o.data.materials.append(m)
    if parent:
        o.parent = parent
    return o


def empty(name, loc=(0, 0, 0)):
    e = bpy.data.objects.new(name, None)
    e.location = loc
    return link(e)


# ---------------- materials ----------------
M_ROAD = bpy.data.materials.new("road")
M_ROAD.use_nodes = True
nt = M_ROAD.node_tree
b = nt.nodes["Principled BSDF"]
noise = nt.nodes.new("ShaderNodeTexNoise"); noise.inputs["Scale"].default_value = 6
ramp = nt.nodes.new("ShaderNodeValToRGB")
ramp.color_ramp.elements[0].color = (0.012, 0.013, 0.016, 1)
ramp.color_ramp.elements[1].color = (0.035, 0.037, 0.042, 1)
nt.links.new(noise.outputs["Fac"], ramp.inputs["Fac"])
nt.links.new(ramp.outputs["Color"], b.inputs["Base Color"])
rr = nt.nodes.new("ShaderNodeMapRange")
rr.inputs["To Min"].default_value = 0.05; rr.inputs["To Max"].default_value = 0.35
n2 = nt.nodes.new("ShaderNodeTexNoise"); n2.inputs["Scale"].default_value = 2.5
nt.links.new(n2.outputs["Fac"], rr.inputs["Value"])
nt.links.new(rr.outputs["Result"], b.inputs["Roughness"])  # nasse Pfützen

M_LINE = mat("line", (0.28, 0.27, 0.24), 0.5)
M_GRASS = mat("verge", (0.03, 0.045, 0.03), 0.9)
M_TRUNK = mat("trunk", (0.05, 0.035, 0.025), 0.9)
M_PINE = mat("pine", (0.02, 0.05, 0.035), 0.85)
M_CAR = mat("car", (0.32, 0.36, 0.42), 0.25, 0.5)
M_GLASS = mat("glass", (0.01, 0.012, 0.015), 0.05, 0.0)
M_TIRE = mat("tire", (0.01, 0.01, 0.01), 0.8)
M_HEAD = mat("headlamp", (1, 1, 1), 0.2, emit=(1.0, 0.92, 0.78), emit_str=25)
M_TAIL = mat("taillamp", (0.5, 0, 0), 0.3, emit=(1, 0.05, 0.02), emit_str=8)
M_SKIN = mat("skin", (0.85, 0.66, 0.5), 0.55)
M_EYE = mat("eye", (0.01, 0.01, 0.01), 0.15)
M_SHINE = mat("shine", (1, 1, 1), 0.2, emit=(1, 1, 1), emit_str=3)
M_PAJ = mat("pyjama", (0.35, 0.45, 0.7), 0.8)
M_HAIR = mat("hair", (0.22, 0.13, 0.06), 0.7)
M_COAT = mat("coat", (0.12, 0.11, 0.1), 0.85)
M_HAT = mat("hat", (0.06, 0.06, 0.06), 0.7)
M_PANTS = mat("pants", (0.15, 0.16, 0.2), 0.85)
M_SIGN = mat("sign", (0.42, 0.18, 0.08), 0.75, 0.4)
M_SIGNTXT = mat("signtxt", (0.75, 0.72, 0.6), 0.6)
M_POLE = mat("pole", (0.25, 0.25, 0.26), 0.5, 0.8)
M_LAMPGLOW = mat("streetglow", (1, 0.75, 0.4), 0.3, emit=(1, 0.7, 0.35), emit_str=15)
M_HOUSE = mat("house", (0.12, 0.12, 0.13), 0.85)
M_WIN = mat("window", (0.2, 0.15, 0.08), 0.4, emit=(1, 0.65, 0.3), emit_str=2.5)
M_RAIN = mat("rain", (0.8, 0.85, 0.9), 0.1, emit=(0.7, 0.75, 0.85), emit_str=0.6)

# ---------------- world & fog ----------------
W = bpy.data.worlds.new("night"); S.world = W; W.use_nodes = True
bg = W.node_tree.nodes["Background"]
bg.inputs["Color"].default_value = (0.012, 0.018, 0.03, 1)
bg.inputs["Strength"].default_value = 1.8
vol = W.node_tree.nodes.new("ShaderNodeVolumePrincipled")
vol.inputs["Density"].default_value = 0.035
vol.inputs["Color"].default_value = (0.55, 0.62, 0.72, 1)
vol.inputs["Anisotropy"].default_value = 0.45
W.node_tree.links.new(vol.outputs["Volume"], W.node_tree.nodes["World Output"].inputs["Volume"])

# Mondlicht (kalt) + weiches Fülllicht, damit nichts schwarz absäuft
sun = bpy.data.lights.new("moon", "SUN"); sun.energy = 0.6; sun.color = (0.55, 0.65, 1.0); sun.angle = 0.2
so = link(bpy.data.objects.new("moon", sun)); so.rotation_euler = (math.radians(55), 0, math.radians(-30))

# ---------------- road & verge (entlang +Y) ----------------
bpy.ops.mesh.primitive_plane_add(size=1, location=(0, 60, 0)); road = bpy.context.active_object
road.scale = (7, 220, 1); bpy.ops.object.transform_apply(scale=True); road.data.materials.append(M_ROAD)
for side in (-1, 1):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(side * 18, 60, -0.02)); g = bpy.context.active_object
    g.scale = (29, 220, 1); bpy.ops.object.transform_apply(scale=True); g.data.materials.append(M_GRASS)
for i in range(60):
    box("dash", (0.15, 1.6, 0.01), (0, -40 + i * 4.0, 0.005), M_LINE, bevel=0)

# ---------------- forest (Tannen, Instanzen) ----------------
def make_pine(name):
    col = bpy.data.collections.new(name)
    t = box(name + "_t", (0.35, 0.35, 2.2), (0, 0, 1.1), M_TRUNK, 0.02)
    parts = [t]
    for k, (r, z) in enumerate([(2.2, 2.2), (1.7, 3.6), (1.15, 4.9), (0.6, 6.0)]):
        bpy.ops.mesh.primitive_cone_add(vertices=7, radius1=r, depth=2.0, location=(0, 0, z))
        c = bpy.context.active_object; c.data.materials.append(M_PINE); parts.append(c)
    for p in parts:
        for cc in p.users_collection: cc.objects.unlink(p)
        col.objects.link(p)
    return col

pine = make_pine("pine")
for i in range(260):
    side = random.choice((-1, 1))
    x = side * random.uniform(5.5, 40)
    y = random.uniform(-50, 170)
    if 70 < y < 105 and abs(x) < 16:  # Platz für den Ort
        continue
    inst = bpy.data.objects.new("pi", None)
    inst.instance_type = "COLLECTION"; inst.instance_collection = pine
    s = random.uniform(0.8, 1.6)
    inst.location = (x, y, 0); inst.scale = (s, s, s * random.uniform(0.9, 1.3))
    inst.rotation_euler = (0, 0, random.uniform(0, 6.28))
    link(inst)

# ---------------- car ----------------
CAR = empty("car", (0, -30, 0))
box("body", (1.9, 4.4, 0.75), (0, 0, 0.75), M_CAR, 0.12, parent=CAR)
box("cabin", (1.7, 2.3, 0.65), (0, -0.25, 1.45), M_GLASS, 0.15, parent=CAR)
for x in (-0.95, 0.95):
    for y in (-1.4, 1.4):
        bpy.ops.mesh.primitive_cylinder_add(vertices=16, radius=0.36, depth=0.28, location=(x, y, 0.36), rotation=(0, math.radians(90), 0))
        w = bpy.context.active_object; w.data.materials.append(M_TIRE); w.parent = CAR
    box("head", (0.38, 0.06, 0.16), (x * 0.72, 2.21, 0.88), M_HEAD, 0.02, parent=CAR)
    box("tail", (0.38, 0.06, 0.12), (x * 0.72, -2.21, 0.9), M_TAIL, 0.02, parent=CAR)
    sp = bpy.data.lights.new("beam", "SPOT"); sp.energy = 2600; sp.spot_size = math.radians(42); sp.spot_blend = 0.6
    sp.color = (1.0, 0.92, 0.78); sp.shadow_soft_size = 0.1
    so_ = link(bpy.data.objects.new("beam", sp)); so_.parent = CAR; so_.location = (x * 0.72, 2.3, 0.88)
    so_.rotation_euler = (math.radians(-84), 0, 0)
# Auto fährt: Shot 2 und 3
CAR.location = (1.6, -30, 0); CAR.keyframe_insert("location", frame=1)
CAR.location = (1.6, 82, 0); CAR.keyframe_insert("location", frame=420)
for fc in CAR.animation_data.action.fcurves:
    for kp in fc.keyframe_points: kp.interpolation = "LINEAR"

# ---------------- characters (Roblox-Stil) ----------------
def face(parent, z, w, eye_y, bs=1):
    for x in (-w, w):
        box("eye", (0.09, 0.03, 0.13), (x, eye_y, z), M_EYE, 0.02, parent=parent)
        box("shine", (0.03, 0.01, 0.035), (x + 0.025, eye_y - 0.017, z + 0.035), M_SHINE, 0, parent=parent)
    box("brow", (0.14, 0.02, 0.025), (-w, eye_y, z + 0.13), M_EYE, 0, rot=(0, -0.3*bs, 0), parent=parent)
    box("brow", (0.14, 0.02, 0.025), (w, eye_y, z + 0.13), M_EYE, 0, rot=(0, 0.3*bs, 0), parent=parent)
    box("mouth", (0.09, 0.02, 0.08 if bs > 0 else 0.03), (0, eye_y, z - 0.18), M_EYE, 0.01, parent=parent)

def leo(loc):  # 6 Jahre, barfuß, Schlafanzug
    R = empty("leo", loc)
    box("legL", (0.18, 0.2, 0.42), (-0.1, 0, 0.21), M_PAJ, 0.03, parent=R)
    box("legR", (0.18, 0.2, 0.42), (0.1, 0, 0.21), M_PAJ, 0.03, parent=R)
    box("footL", (0.17, 0.24, 0.06), (-0.1, -0.03, 0.03), M_SKIN, 0.02, parent=R)
    box("footR", (0.17, 0.24, 0.06), (0.1, -0.03, 0.03), M_SKIN, 0.02, parent=R)
    box("torso", (0.42, 0.24, 0.45), (0, 0, 0.66), M_PAJ, 0.05, parent=R)
    box("armL", (0.15, 0.17, 0.42), (-0.29, 0, 0.64), M_PAJ, 0.03, parent=R)
    box("armR", (0.15, 0.17, 0.42), (0.29, 0, 0.64), M_PAJ, 0.03, parent=R)
    H = empty("leohead", (0, 0, 1.08)); H.parent = R
    box("head", (0.46, 0.42, 0.44), (0, 0, 0), M_SKIN, 0.09, parent=H)
    box("hair", (0.5, 0.46, 0.14), (0, 0.02, 0.2), M_HAIR, 0.05, parent=H)
    face(H, 0.02, 0.1, -0.215)
    return R, H

def arthur(loc):  # älterer Mann, langer Mantel, Hut
    R = empty("arthur", loc)
    box("legs", (0.5, 0.3, 0.9), (0, 0, 0.45), M_PANTS, 0.04, parent=R)
    box("coat", (0.72, 0.38, 1.25), (0, 0, 1.15), M_COAT, 0.06, parent=R)
    box("armL", (0.2, 0.24, 0.95), (-0.47, 0, 1.25), M_COAT, 0.04, parent=R)
    box("armR", (0.2, 0.24, 0.95), (0.47, 0, 1.25), M_COAT, 0.04, parent=R)
    H = empty("arthead", (0, 0, 2.05)); H.parent = R
    box("head", (0.56, 0.5, 0.52), (0, 0, 0), M_SKIN, 0.1, parent=H)
    box("brim", (0.85, 0.75, 0.04), (0, 0, 0.27), M_HAT, 0.02, parent=H)
    box("crown", (0.56, 0.5, 0.26), (0, 0, 0.4), M_HAT, 0.04, parent=H)
    face(H, 0.0, 0.12, -0.255, bs=-1)
    return R, H

LEO, LEOH = leo((0, 8, 0))
ART, ARTH = arthur((0, 88, 0))
# Leben: Atmen und langsames Kopfneigen
for o, amp in ((LEOH, 0.02), (ARTH, 0.015)):
    for f in range(1, 601, 45):
        o.location.z += amp if (f // 45) % 2 else -amp
        o.keyframe_insert("location", index=2, frame=f)
LEOH.rotation_euler = (0, 0, 0); LEOH.keyframe_insert("rotation_euler", frame=40)
LEOH.rotation_euler = (math.radians(-6), 0, math.radians(14)); LEOH.keyframe_insert("rotation_euler", frame=110)

# ---------------- Ortsschild, Diner, Häuser, Laternen ----------------
SG = empty("sign", (-4.6, 60, 0))
box("p1", (0.08, 0.08, 2.2), (-0.7, 0, 1.1), M_POLE, 0.01, parent=SG)
box("p2", (0.08, 0.08, 2.2), (0.7, 0, 1.1), M_POLE, 0.01, parent=SG)
box("plate", (1.9, 0.05, 0.75), (0, 0, 2.0), M_SIGN, 0.03, parent=SG)
bpy.ops.object.text_add(location=(0, -0.04, 1.92), rotation=(math.radians(90), 0, 0))
tx = bpy.context.active_object; tx.data.body = "GRAUWALD"; tx.data.size = 0.42; tx.data.align_x = "CENTER"
tx.data.extrude = 0.01; tx.data.materials.append(M_SIGNTXT); tx.parent = SG
SG.rotation_euler = (0, 0, math.radians(-25))

for i, (x, y) in enumerate([(-11, 78), (11, 80), (-12, 92), (12, 96), (-10, 104)]):
    box("house", (6, 6, 4.5), (x, y, 2.25), M_HOUSE, 0.08)
    box("roof", (6.6, 6.6, 0.4), (x, y, 4.7), M_HAT, 0.05)
    box("win", (1.2, 0.05, 1.0), (x + (2.2 if x < 0 else -2.2) * 0 + (1.6 if x < 0 else -1.6), y - 3.02, 2.3), M_WIN if i in (1, 3) else M_HOUSE, 0.02)
for y in (66, 84, 100):
    for side in (-1, 1):
        box("lp", (0.12, 0.12, 4.2), (side * 4.6, y, 2.1), M_POLE, 0.01)
        box("lg", (0.4, 0.4, 0.2), (side * 4.6, y, 4.25), M_LAMPGLOW, 0.03)
        pl = bpy.data.lights.new("street", "POINT"); pl.energy = 260; pl.color = (1, 0.72, 0.4); pl.shadow_soft_size = 0.3
        po = link(bpy.data.objects.new("street", pl)); po.location = (side * 4.6, y, 4.0)
        # Laterne bei y=100 dimmt langsam aus (kein Flackern)
        if y == 100:
            pl.energy = 260; pl.keyframe_insert("energy", frame=500)
            pl.energy = 15; pl.keyframe_insert("energy", frame=590)

# ---------------- Regen (Partikel) ----------------
bpy.ops.mesh.primitive_cylinder_add(vertices=4, radius=0.006, depth=0.45, rotation=(0, math.radians(90), 0))
drop = bpy.context.active_object; bpy.ops.object.transform_apply(rotation=True); drop.data.materials.append(M_RAIN); drop.location = (0, -500, -50)
def rain_over(cx, cy, w, l, z=14, n=6000):
    bpy.ops.mesh.primitive_plane_add(size=1, location=(cx, cy, z))
    em = bpy.context.active_object; em.scale = (w, l, 1)
    ps = em.modifiers.new("rain", "PARTICLE_SYSTEM").particle_system.settings
    ps.count = n; ps.frame_start = -120; ps.frame_end = 600; ps.lifetime = 60
    ps.emit_from = "FACE"; ps.normal_factor = 0; ps.object_align_factor[2] = -9
    ps.render_type = "OBJECT"; ps.instance_object = drop; ps.particle_size = 1
    ps.use_rotations = True; ps.rotation_mode = "VEL"
    ps.effector_weights.gravity = 0
    ps.normal_factor = 0; ps.object_align_factor = (0, 0, -9)
    em.hide_render = False
    em.show_instancer_for_render = False
rain_over(0, 5, 14, 30)
rain_over(1.6, 60, 18, 60, n=9000)

# ---------------- Kameras & Shots ----------------
def cam(name, lens=28):
    c = bpy.data.cameras.new(name); c.lens = lens; c.clip_end = 400; c.dof.use_dof = True
    o = link(bpy.data.objects.new(name, c)); return o

def key(o, f, loc, rot):
    o.location = loc; o.rotation_euler = [math.radians(a) for a in rot]
    o.keyframe_insert("location", frame=f); o.keyframe_insert("rotation_euler", frame=f)

# Shot 1 (1–120): tief über nassem Asphalt gleitend auf Leo zu
C1 = cam("c1", 30); C1.data.dof.focus_object = LEOH; C1.data.dof.aperture_fstop = 2.0
key(C1, 1, (0.3, -2, 0.35), (88, 0, 0)); key(C1, 120, (0.15, 5.2, 0.75), (86, 0, 0))
L1 = bpy.data.lights.new("keyleo", "AREA"); L1.energy = 120; L1.size = 2; L1.color = (1, 0.93, 0.8)
l1 = link(bpy.data.objects.new("keyleo", L1)); l1.location = (0.6, 3.5, 1.5); l1.rotation_euler = (math.radians(80), 0, 0)
L1b = bpy.data.lights.new("rimleo", "POINT"); L1b.energy = 60; L1b.shadow_soft_size = 0.5; L1b.color = (0.55, 0.7, 1)
l1b = link(bpy.data.objects.new("rimleo", L1b)); l1b.location = (0.4, 10.5, 2.2); l1b.rotation_euler = (math.radians(-70), 0, 0)
Lg = bpy.data.lights.new("groundfill", "AREA"); Lg.energy = 70; Lg.size = 6; Lg.color = (0.6, 0.7, 0.95)
lg = link(bpy.data.objects.new("groundfill", Lg)); lg.location = (0, 1.5, 4); lg.rotation_euler = (0, 0, 0)
# Shot 2 (121–270): seitliche Fahrt mit dem Auto durch den Wald
C2 = cam("c2", 24); C2.data.dof.focus_object = CAR; C2.data.dof.aperture_fstop = 4
def car_y(f): return -30 + (f - 1) * (112 / 419)
key(C2, 121, (10.5, car_y(121) + 7, 2.2), (83, 0, 118)); key(C2, 270, (9.5, car_y(270) + 3, 1.6), (85, 0, 104))
# Shot 3 (271–420): Ortsschild im Nebel, Auto rollt vorbei
C3 = cam("c3", 35); C3.data.dof.focus_object = SG; C3.data.dof.aperture_fstop = 2.8
key(C3, 271, (-3.0, 55.0, 1.5), (86, 0, 28)); key(C3, 420, (-3.2, 56.0, 1.9), (85, 0, -14))
# Shot 4 (421–600): Arthur im Scheinwerferlicht, langsamer Push-in
C4 = cam("c4", 40); C4.data.dof.focus_object = ARTH; C4.data.dof.aperture_fstop = 2.2
key(C4, 421, (-1.2, 77.0, 1.4), (86, 0, -9)); key(C4, 600, (-0.9, 81.8, 1.75), (87, 0, -7))
L4 = bpy.data.lights.new("rimart", "POINT"); L4.energy = 120; L4.shadow_soft_size = 0.4; L4.color = (0.55, 0.7, 1)
l4 = link(bpy.data.objects.new("rimart", L4)); l4.location = (-1.5, 91, 3); l4.rotation_euler = (math.radians(-60), 0, math.radians(-20))
L4b = bpy.data.lights.new("keyart", "POINT"); L4b.energy = 70; L4b.shadow_soft_size = 0.6; L4b.color = (1, 0.9, 0.75)
l4b = link(bpy.data.objects.new("keyart", L4b)); l4b.location = (1, 85, 2.3); l4b.rotation_euler = (math.radians(75), 0, 0)

for o in (C1, C2, C3, C4):
    if o.animation_data:
        for fc in o.animation_data.action.fcurves:
            for kp in fc.keyframe_points: kp.interpolation = "BEZIER"; kp.easing = "EASE_IN_OUT"

for f, c in ((1, C1), (121, C2), (271, C3), (421, C4)):
    m = S.timeline_markers.new(c.name, frame=f); m.camera = c
S.camera = C1

if A.save:
    bpy.ops.wm.save_as_mainfile(filepath=A.save)
bpy.ops.render.render(animation=True)
