const batch = new Map<HTMLImageElement, string>();
export function queueAquariumArt(img: HTMLImageElement, file: string) {
  batch.set(img, file);
}
let ready: Promise<void> | undefined;
export function prepareArt() {
  return (ready ??= Promise.all(
    [...batch].map(async ([img, name]) => {
      img.src = "../assets/" + name;
      await img.decode();
    }),
  )
    .then(() => {})
    .catch((e) => {
      ready = undefined;
      throw e;
    }));
}
