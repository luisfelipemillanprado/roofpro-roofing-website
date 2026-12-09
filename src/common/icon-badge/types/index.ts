export type IconBadgeKey =
  | "wrench"
  | "clipboard"
  | "document"
  | "notebookPen"
  | "listTodo"
  | "hammer"
  | "shield"
  | "award"
  | "hardhat"
  | "handshake"
  | "thumbsUp"
  | "users"
  | "phone"
  | "star"
  | "alert"
  | "target"
  | "calendar"
  | "clockRotate"
  | "badgeCheck"
  | "banknote"
  | "layers"
  | "gem"
  | "dollar"
  | "brickWallShield"
  | "tags"
  | "toolbox"
  | "certificate"
  | "creditCardCheck"
  | "truckElectric"
  | "headset"
  | "mapPinHouse"
  | "housePlus"
  | "userCheck"
  | "hourglass"
  | "smile";

export type IconBadgeSize = "stat" | "feature";
export type IconBadgeTone = "card" | "muted" | "panel";

export interface IconBadgeProps {
  icon: IconBadgeKey;
  size: IconBadgeSize;
  tone: IconBadgeTone;
}
