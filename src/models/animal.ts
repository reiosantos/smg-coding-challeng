export interface Response {
    data: Animal[]
    meta: Meta
    links: Links
}

export interface DetailResponse {
    data: Animal
    links: Links
}

export interface Animal {
    id: string
    type: string
    attributes: Attributes
    relationships: Relationships
}

export interface Attributes {
    name: string
    description: string
    life: Life
    male_weight: MaleWeight
    female_weight: FemaleWeight
    hypoallergenic: boolean
}

export interface Life {
    max: number
    min: number
}

export interface MaleWeight {
    max: number
    min: number
}

export interface FemaleWeight {
    max: number
    min: number
}

export interface Relationships {
    group: Group
}

export interface Group {
    data: Datum
}

export interface Datum {
    id: string
    type: string
}

export interface Meta {
    pagination: Pagination
}

export interface Pagination {
    current: number
    next: number
    last: number
    records: number
}

export interface Links {
    self: string
    current: string
    next: string
    last: string
}
