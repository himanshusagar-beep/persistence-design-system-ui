# Full Figma archive

The repository now has two complementary layers:

1. **Production design system** — tested React components, tokens, interaction patterns and accessibility guidance.
2. **Complete original Figma source** — every page, frame, image, video, prototype relationship and exploratory design preserved in the downloadable `.fig` archive.

## Why the source is a Release asset

The complete Figma export is approximately 1.5 GB, above GitHub's normal 100 MB repository-file limit. It is therefore attached to the `figma-source-v1` GitHub Release instead of being inserted into Git history.

[Download the complete Figma source](https://github.com/himanshusagar-beep/persistence-design-system-ui/releases/download/figma-source-v1/persistence-landing-page-full.fig)

The archive was tested with `unzip -t` and contains its original `canvas.fig`, metadata, thumbnail, images and videos. See [`figma-source/README.md`](../figma-source/README.md) for the checksum and full page list.

## What “everything” means

The `.fig` release asset is the authoritative, lossless copy of the complete Figma document. The web design-system implementation remains intentionally componentized: duplicates, experiments and presentation-only artwork are preserved in the source archive without becoming redundant product APIs.
