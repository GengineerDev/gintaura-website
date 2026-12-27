# Photos and videos

> Once Sanity is connected, add photos and videos there instead. See `CMS_GUIDE.md`. The shapes and rules below still apply.

Until official media is added, each space shows a branded botanical illustration.

## Add or replace an item

1. Put the photo in the folder below, with a lowercase, hyphenated name such as
   `capsules-front.jpg`.
2. Add an entry to `src/content/media.ts` with `status: "pending"`.
3. Once the owner approves it, change the status to `"approved"` and publish.

To replace an item later, change its `src`. To remove it, set it to `"pending"`.

```ts
{
  id: "capsules-front",
  kind: "image",
  slot: "product.malunggay-capsules",
  category: "product",
  status: "pending",
  alt: "Describe what the photo shows",
  uploadedOn: "2027-01-15",
  src: "/images/products/malunggay-capsules/capsules-front.jpg",
  width: 2000,
  height: 2000,
}
```

## Spaces

| Slot | Shape | Suggested size |
| --- | --- | --- |
| `home.hero` | Portrait 4:5, optional `mobileSrc` | 1600 x 2000 |
| `home.about`, `story.beginning`, `story.farm`, `farm.introduction`, `farm.cultivation` | Landscape 3:2 | 2400 x 1600 |
| `farm.gallery` (several) | Landscape 3:2 | 2400 x 1600 |
| `home.farmVideo`, `farm.video` | Widescreen 16:9 | 1920 x 1080 |
| `product.<slug>` (several, first is the main one) | Square | 2000 x 2000 |

`story.farm` appears once the related draft text is published.

## Folders

- Products: `public/images/products/<product-slug>/`
- Farm: `public/images/farm/`
- Video poster images: `public/video-posters/`

## Videos

- Do not add video files to Git. Host the MP4 elsewhere and use its https address as `src`.
- Every video needs a `poster` image. Add `captions` (a WebVTT file) or a `transcript` when anyone speaks.
- Videos load only when played. The optional hero video is silent, can be paused, and stays still for visitors who prefer reduced motion.

## Before approving

- We have the right to use it, and consent from anyone recognizable.
- Hidden data such as GPS location is removed. Phone photos usually contain it.
- It really shows what the text says it shows.
- Packaging and labels are the approved versions.
- It does not show processing or production. Hold that footage as `"pending"` until the
  activities and permits at the San Pablo farm are confirmed.

`npm test` checks the list for missing files, missing alt text and unknown products.
