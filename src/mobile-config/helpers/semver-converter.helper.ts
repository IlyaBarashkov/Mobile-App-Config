export function semVerToNumbers(semVer: string): [number, number, number] {
  const [major, minor, patch] = semVer.split('.');

  return [+major, +minor, +patch];
}

export function numbersToSemVer(nums: [number, number, number]): string {
  return `${nums[0]}.${nums[1]}.${nums[2]}`;
}
