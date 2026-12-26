"""Flux of F = r/|r|^3 out of a cube, by summing over small squares. No packages needed."""
from math import pi, sqrt


def field(x, y, z):
    r3 = sqrt(x * x + y * y + z * z) ** 3
    return x / r3, y / r3, z / r3


def flux(centre, side, n=60):
    """Outward flux through each of the six faces, midpoint rule with n*n squares per face."""
    h = side / n
    faces = []
    for axis in range(3):
        for sign in (1, -1):
            total = 0.0
            for i in range(n):
                for j in range(n):
                    u = -side / 2 + (i + 0.5) * h
                    v = -side / 2 + (j + 0.5) * h
                    p = [0.0, 0.0, 0.0]
                    p[axis] = sign * side / 2
                    p[(axis + 1) % 3] = u
                    p[(axis + 2) % 3] = v
                    point = [p[k] + centre[k] for k in range(3)]
                    total += sign * field(*point)[axis] * h * h
            faces.append(total)
    return faces


for centre in [(0, 0, 0), (0.5, 0.3, -0.2), (3, 0, 0)]:
    faces = flux(centre, 2)
    print("centre", centre)
    print("  faces:", " ".join(f"{f:7.3f}" for f in faces))
    print(f"  total: {abs(sum(faces)) / pi:.3f} pi")
