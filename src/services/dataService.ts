import type { Scan } from "../types/Scan";

let scans: Scan[] = [
  {
    id: "1",
    productName: "Weed Killer X",
    ingredient: "Glyphosate",
    createdAt: "2026-04-01",
    photoUrl: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=200"
  },
  {
    id: "2",
    productName: "Paint Remover",
    ingredient: "Lead",
    createdAt: "2026-04-02",
    photoUrl: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?w=200"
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