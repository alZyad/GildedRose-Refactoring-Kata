export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }

  isAgedBrie(): boolean {
    return this.name === "Aged Brie";
  }

  isSulfuras(): boolean {
    return this.name === "Sulfuras, Hand of Ragnaros";
  }

  isBackstagePass(): boolean {
    return this.name === "Backstage passes to a TAFKAL80ETC concert";
  }

  isPositiveQuality(): boolean {
    return this.quality > 0;
  }

  isLessThanFiftyQuality(): boolean {
    return this.quality < 50;
  }

  increaseQuality(): void {
    this.quality = this.quality + 1;
  }

  decreaseQuality(): void {
    this.quality = this.quality - 1;
  }

  isMediumSellIn(): boolean {
    return this.sellIn < 11 && this.sellIn > 5;
  }

  isLowSellIn(): boolean {
    return this.sellIn < 6;
  }

  isNegativeSellIn(): boolean {
    return this.sellIn < 0;
  }

  decreaseSellIn(): void {
    this.sellIn = this.sellIn - 1;
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      if (item.isSulfuras()) continue;

      if (item.isAgedBrie()) {
        if (item.isLessThanFiftyQuality()) item.increaseQuality();
        item.decreaseSellIn();
        if (item.isNegativeSellIn() && item.isLessThanFiftyQuality()) {
          item.increaseQuality();
        }
      }

      if (
        !item.isAgedBrie() &&
        !item.isBackstagePass() &&
        item.isPositiveQuality() &&
        !item.isSulfuras()
      ) {
        item.decreaseQuality();
      }

      if (item.isBackstagePass() && item.isLessThanFiftyQuality()) {
        item.increaseQuality();
      }

      if (
        item.isBackstagePass() &&
        item.isLessThanFiftyQuality() &&
        item.isMediumSellIn()
      ) {
        item.increaseQuality();
      }

      if (
        item.isBackstagePass() &&
        item.isLessThanFiftyQuality() &&
        item.isLowSellIn()
      ) {
        item.increaseQuality();
        item.increaseQuality();
      }

      if (!item.isSulfuras() && !item.isAgedBrie()) {
        item.decreaseSellIn();
      }

      if (
        item.isNegativeSellIn() &&
        !item.isAgedBrie() &&
        !item.isBackstagePass() &&
        item.isPositiveQuality() &&
        !item.isSulfuras()
      ) {
        item.decreaseQuality();
      }

      if (
        item.isNegativeSellIn() &&
        !item.isAgedBrie() &&
        item.isBackstagePass()
      ) {
        item.quality = 0;
      }
    }

    return this.items;
  }
}
