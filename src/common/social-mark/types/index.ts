/* a network's logo, its name (which doubles as the alt) and the profile it links to */
export interface SocialMarkData {
  logo: string;
  name: string;
  href: string;
}

export interface SocialMarkProps {
  mark: SocialMarkData;
}
