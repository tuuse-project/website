
export interface HomeHero {
  eyebrow?: string
  title?: string
  description?: string
  image?: string
  buttonText?: string
  buttonUrl?: string
}

export interface HomeGallery {
  images: string[]
}

export interface HomeAbout {
  eyebrow?: string
  title?: string
  description?: string
  image?: string
}

export interface HomePresale {
  enabled?: boolean
  event?: string
}

export interface HomePage {
  hero?: HomeHero
  gallery?: string[]
  about?: HomeAbout
  presale?: HomePresale
}

export interface HomeEvent {
  id: string
  slug: string
  title: string
  description: string
  date: string
  status: string
  meta?: {
    afishe?: string
  }
}
