export const getIcon = (code: number): string => {
  if (code === 0) {
    return "/images/icon-sunny.webp";
  }

  if (code === 1 || code === 2 || code === 3) {
    return "/images/icon-partly-cloudy.webp";
  }

  if (code === 45 || code === 48) {
    return "/images/icon-fog.webp";
  }

  if (code === 51 || code === 53 || code === 55 || code === 56 || code === 57) {
    return "/images/icon-drizzle.webp";
  }

  if (code === 61 || code === 63 || code === 65 || code === 66 || code === 67) {
    return "/images/icon-rain.webp";
  }

  if (
    code === 71 ||
    code === 73 ||
    code === 75 ||
    code === 77 ||
    code === 80 ||
    code === 81 ||
    code === 82 ||
    code === 85 ||
    code === 86
  ) {
    return "/images/icon-snow.webp";
  }

  if (code === 95 || code === 96 || code === 99) {
    return "/images/icon-storm.webp";
  }

  return "/icons/unknown.svg"; // fallback
};
