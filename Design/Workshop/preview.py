"""Static orthographic render and a metre-based glTF view of the actual print meshes."""

from pathlib import Path
import json
import sys

import numpy as np
import trimesh
import vtk
from vtkmodules.util.numpy_support import numpy_to_vtk, numpy_to_vtkIdTypeArray


def read_assembly(folder):
    info = json.loads((folder / "Montage.json").read_text())
    meshes = {}
    for part in info["parts"]:
        name = part["name"]
        mesh = trimesh.load_mesh(folder / "STL" / (name + ".stl"))
        mesh.apply_transform(np.array(part["placement"]))
        meshes[name] = (mesh, part["color"])
    return info, meshes


def glb(folder, info, meshes):
    scene = trimesh.Scene()
    # glTF uses metres with +Y up, camera on positive Z.
    v = np.array(info["view"], dtype=float)
    v[2] = 0
    v /= np.linalg.norm(v)
    matrix = np.eye(4)
    matrix[:3, :3] = np.array([np.cross([0, 0, 1], v), [0, 0, 1], v]) * 0.001
    for name, (mesh, color) in meshes.items():
        mesh = mesh.copy()
        mesh.apply_transform(matrix)
        material = trimesh.visual.material.PBRMaterial(
            name="Lack_" + color,
            baseColorFactor=list(bytes.fromhex(color)) + [255],
            metallicFactor=0.25,
            roughnessFactor=0.48,
        )
        mesh.visual = trimesh.visual.TextureVisuals(material=material)
        scene.add_geometry(mesh, node_name=name, geom_name=name)
    scene.apply_translation(-scene.bounds.mean(axis=0))
    path = folder / (folder.name + ".glb")
    scene.export(path)
    if len(trimesh.load_scene(path).geometry) != len(meshes):
        raise ValueError(path)


def actor(mesh, color):
    data = vtk.vtkPolyData()
    pts = vtk.vtkPoints()
    pts.SetData(numpy_to_vtk(np.asarray(mesh.vertices), deep=True))
    data.SetPoints(pts)
    polys = vtk.vtkCellArray()
    polys.SetData(
        numpy_to_vtkIdTypeArray(np.arange(len(mesh.faces) + 1, dtype="int64") * 3, deep=True),
        numpy_to_vtkIdTypeArray(mesh.faces.astype("int64").ravel(), deep=True),
    )
    data.SetPolys(polys)
    normals = vtk.vtkPolyDataNormals()
    normals.SetInputData(data)
    normals.SetFeatureAngle(35)
    mapper = vtk.vtkPolyDataMapper()
    mapper.SetInputConnection(normals.GetOutputPort())
    actor = vtk.vtkActor()
    actor.SetMapper(mapper)
    props = actor.GetProperty()
    props.SetColor(*(v / 255 for v in bytes.fromhex(color)))
    props.SetInterpolationToPhong()
    props.SetAmbient(0.32)
    props.SetDiffuse(0.72)
    props.SetSpecular(0.29)
    props.SetSpecularPower(34)
    return actor


def draw(window, folder, info, meshes, *, diagram=False):
    renderer = vtk.vtkRenderer()
    window.AddRenderer(renderer)
    renderer.SetBackground(0.055, 0.078, 0.112)
    renderer.SetBackground2(0.14, 0.20, 0.25)
    renderer.GradientBackgroundOn()
    if diagram:
        renderer.GradientBackgroundOff()
        renderer.SetBackground(1, 1, 1)
    for mesh, color in meshes.values():
        renderer.AddActor(actor(mesh, color))
    cam = renderer.GetActiveCamera()
    points = np.vstack([m.vertices for m, _ in meshes.values()])
    # Fit the projected bounding box instead of a sphere around the model.
    direction = np.array(info["view"])
    direction = direction / np.linalg.norm(direction)
    right = np.cross([0, 0, 1], direction)
    right /= np.linalg.norm(right)
    up = np.cross(direction, right)
    basis = np.array([right, up, direction])
    p = points @ basis.T
    mid = (p.min(axis=0) + p.max(axis=0)) * 0.5
    center = mid @ basis
    width, height, depth = np.ptp(p, axis=0)
    scale = max(height, width * 2 / 3) * 0.57
    cam.SetFocalPoint(*center)
    cam.SetPosition(*(center + direction * (depth + scale * 4)))
    cam.SetViewUp(*up)
    cam.ParallelProjectionOn()
    cam.SetParallelScale(scale)
    renderer.ResetCameraClippingRange()
    for pos, power, tint in [
        ((-0.6, 0.95, 1), 1.25, (1, 0.96, 0.89)),
        ((0.9, 0.45, 0.5), 0.64, (0.69, 0.84, 1)),
        ((-0.4, 1, -1), 1.05, (0.73, 0.93, 1)),
        ((0.2, -1, 0.3), 0.28, (1, 0.83, 0.66)),
    ]:
        light = vtk.vtkLight()
        light.SetLightTypeToCameraLight()
        light.SetPosition(*pos)
        light.SetIntensity(power)
        light.SetColor(*tint)
        renderer.AddLight(light)
    renderer.SetUseSSAO(True)
    renderer.SetSSAORadius(scale * 0.15)
    renderer.SetSSAOBias(scale * 0.0008)
    renderer.SetSSAOKernelSize(48)
    renderer.SetSSAOBlur(True)
    window.Render()
    shot = vtk.vtkWindowToImageFilter()
    shot.SetInput(window)
    shot.ReadFrontBufferOff()
    shot.Update()
    aa = vtk.vtkImageResize()
    aa.SetInputConnection(shot.GetOutputPort())
    aa.SetOutputDimensions(1050, 700, 1)
    if diagram:
        writer = vtk.vtkJPEGWriter()
        writer.SetQuality(92)
        writer.WriteToMemoryOn()
    else:
        writer = vtk.vtkPNGWriter()
        writer.SetFileName(str(folder / "Vorschau.png"))
    writer.SetInputConnection(aa.GetOutputPort())
    writer.Write()
    window.RemoveRenderer(renderer)
    if diagram:
        return bytes(memoryview(writer.GetResult()))


if __name__ == "__main__":
    window = vtk.vtkRenderWindow()
    window.SetOffScreenRendering(1)
    window.SetSize(2100, 1400)
    window.SetMultiSamples(0)
    for folder in map(Path, sys.argv[1:]):
        print(folder, flush=True)
        info, meshes = read_assembly(folder)
        glb(folder, info, meshes)
        draw(window, folder, info, meshes)
    window.Finalize()
