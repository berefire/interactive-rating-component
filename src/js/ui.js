export function show(element) {
  element.hidden = false;
  void element.offsetWidth;

  element.classList.remove("is-hidden");
  element.classList.add("is-visible");
}

export async function hide(element) {
  element.classList.remove("is-visible");
  element.classList.add("is-hidden");

  await Promise.allSettled(
    element.getAnimations().map((animation) => animation.finished)
  );

  if(element.classList.contains("is-hidden")) {
    element.hidden = true;
  }
}
