import type { Ref } from 'vue'

export type CollectionItem = {
  ref: HTMLElement | null
} & Record<string, unknown>

export type ElCollectionInjectionContext = {
  itemMap: Map<HTMLElement, CollectionItem>
  getItems: () => CollectionItem[]
  collectionRef: Ref<HTMLElement | undefined>
}

export type ElCollectionItemInjectionContext = {
  collectionItemRef: Ref<HTMLElement | undefined>
}
