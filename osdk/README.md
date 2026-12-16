<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-hikyaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-hikyaku-v1`
- **Display Name**: Hikyaku Shusetsu Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `hikyakuShusetsuToRepositoryAnchor` -> `gov.RepositoryAnchor`, `hikyakuShusetsuToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `HikyakuJob` (PK: `entityId`) — A messenger job representing a single legal procedure execution from stamp purchase through dispatch, governed by the step state machine.
- `ShusetsuStep` (PK: `entityId`) — A single step in the hikyaku procedure state machine; no step is considered complete without captured evidence.
- `ShusetsuBunsho` (PK: `entityId`) — A legal document (bunsho) that the hikyaku is responsible for handling — purchasing stamps for, sealing, and dispatching, but never drafting, amending, or signing.
- `ShoukyoShoumei` (PK: `entityId`) — A revenue stamp (shoukyo shoumei) purchased by the hikyaku for affixing to documents; the hikyaku never cancels the stamp itself.
- `HoukaiBukuro` (PK: `entityId`) — A sealed envelope (houkai buukuro) containing documents prepared for dispatch by the hikyaku.
- `Shuuryouin` (PK: `entityId`) — A completion seal (shuuryouin) applied by the governor to mark a job as fully executed with all evidence preserved.
