import fitz  # PyMuPDF
from dataclasses import dataclass
from typing import List, Tuple
import math


# ----------------------------
# Data structure
# ----------------------------
@dataclass
class VecItem:
    x0: float
    y0: float
    x1: float
    y1: float
    kind: str   # 'line', 'rect', etc.
    raw: object


# ----------------------------
# Extract vector primitives
# ----------------------------
def extract_vectors(page) -> List[VecItem]:
    drawings = page.get_drawings()
    items = []

    for d in drawings:
        rect = d["rect"]
        ops = d["items"]

        for op in ops:
            t = op[0]

            if t == "l":  # line
                p1, p2 = op[1], op[2]
                x0, y0 = min(p1.x, p2.x), min(p1.y, p2.y)
                x1, y1 = max(p1.x, p2.x), max(p1.y, p2.y)

                items.append(VecItem(x0, y0, x1, y1, "line", op))

            elif t == "re":  # rectangle (often strokes or glyph parts)
                r = op[1]
                items.append(VecItem(r.x0, r.y0, r.x1, r.y1, "rect", op))

            elif t == "c":  # curve (Bezier)
                pts = op[1:]
                xs = [p.x for p in pts]
                ys = [p.y for p in pts]

                items.append(VecItem(
                    min(xs), min(ys), max(xs), max(ys),
                    "curve", op
                ))

    return items


# ----------------------------
# Distance between items
# ----------------------------
def dist(a: VecItem, b: VecItem) -> float:
    ax = (a.x0 + a.x1) / 2
    ay = (a.y0 + a.y1) / 2
    bx = (b.x0 + b.x1) / 2
    by = (b.y0 + b.y1) / 2
    return math.hypot(ax - bx, ay - by)


# ----------------------------
# Clustering (simple agglomeration)
# ----------------------------
def cluster_items(items: List[VecItem], threshold=8.0):
    clusters = []

    for item in items:
        placed = False

        for cluster in clusters:
            # compare against cluster centroid
            if any(dist(item, c) < threshold for c in cluster):
                cluster.append(item)
                placed = True
                break

        if not placed:
            clusters.append([item])

    return clusters


# ----------------------------
# Merge cluster bounding boxes
# ----------------------------
def cluster_bbox(cluster):
    x0 = min(i.x0 for i in cluster)
    y0 = min(i.y0 for i in cluster)
    x1 = max(i.x1 for i in cluster)
    y1 = max(i.y1 for i in cluster)
    return (x0, y0, x1, y1)


# ----------------------------
# Heuristic: detect text-like clusters
# ----------------------------
def is_text_like(cluster):
    # heuristic rules:

    width = max(i.x1 for i in cluster) - min(i.x0 for i in cluster)
    height = max(i.y1 for i in cluster) - min(i.y0 for i in cluster)

    # ignore long lines (likely separators)
    if width > 100 and height < 3:
        return False

    # ignore single strokes
    if len(cluster) < 3:
        return False

    return True


# ----------------------------
# Main pipeline
# ----------------------------
def analyze_pdf(path):
    doc = fitz.open(path)
    page = doc[0]

    vectors = extract_vectors(page)
    clusters = cluster_items(vectors)

    results = []

    for c in clusters:
        if is_text_like(c):
            bbox = cluster_bbox(c)
            results.append({
                "bbox": bbox,
                "items": len(c),
                "cluster": c
            })

    return results


# ----------------------------
# Run
# ----------------------------
if __name__ == "__main__":
    pdf_path = "C:\\Users\\User\\OneDrive - BGSzC Pestszentlőrinci Technikum\\Vizsga\\fromTestTopdf.pdf"
    results = analyze_pdf(pdf_path)

    for i, r in enumerate(results):
        print(f"\n--- Cluster {i} ---")
        print("BBox:", r["bbox"])
        print("Items:", r["items"])