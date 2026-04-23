import type { Scan } from "../types/Scan";

let scans: Scan[] = [
  {
    id: "1",
    productName: "Weed Killer X",
    ingredient: "Glyphosate",
    createdAt: "2026-04-01",
    photoUrl: "/images/WeedKiller1.png"
  },
  {
    id: "2",
    productName: "Paint Remover",
    ingredient: "Dichloromethane",
    createdAt: "2026-04-02",
    photoUrl: "/images/PaintRemover.png"
  }
];
export function listScans(): Promise<Scan[]> {
  return Promise.resolve(scans);
}

export function getScan(id: string): Promise<Scan | undefined> {
  return Promise.resolve(scans.find(s => s.id === id));
}

export function updateScan(id: string, data: Partial<Scan>): Promise<void> {
  const index = scans.findIndex(s => s.id === id);
  if (index !== -1) {
    scans[index] = { ...scans[index], ...data };
  }
  return Promise.resolve();
}

export function deleteScan(id: string): Promise<void> {
  scans = scans.filter(s => s.id !== id);
  return Promise.resolve();
}

export function createScan(data: Omit<Scan, "id">): Promise<void> {
  const newScan: Scan = {
    ...data,
    id: Date.now().toString()
  };

  scans.push(newScan);
  return Promise.resolve();
}