-- D1: yalnızca katalog indeksi ve facet araması. Video baytı veya proje durumu BURADA TUTULMAZ.
CREATE TABLE IF NOT EXISTS effects (
  id TEXT PRIMARY KEY,
  name_tr TEXT NOT NULL,
  description_tr TEXT NOT NULL,
  category TEXT NOT NULL,
  engine TEXT NOT NULL,
  performance TEXT NOT NULL,
  moods TEXT NOT NULL,
  purposes TEXT NOT NULL,
  tags TEXT NOT NULL,
  keywords_tr TEXT NOT NULL,
  keywords_en TEXT NOT NULL,
  license_spdx TEXT NOT NULL,
  attribution_required INTEGER NOT NULL DEFAULT 0,
  preview_url TEXT NOT NULL,
  file_url TEXT NOT NULL,
  manifest_json TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_cat_perf ON effects(category, performance);
CREATE INDEX IF NOT EXISTS idx_license ON effects(license_spdx);
