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
      if (
        !this.items[i].isAgedBrie() &&
        !this.items[i].isBackstagePass() &&
        this.items[i].isPositiveQuality() &&
        !this.items[i].isSulfuras()
      ) {
        this.items[i].decreaseQuality();
      }

      if (
        (this.items[i].isAgedBrie() || this.items[i].isBackstagePass()) &&
        this.items[i].isLessThanFiftyQuality()
      ) {
        this.items[i].increaseQuality();
      }

      if (
        this.items[i].isBackstagePass() &&
        this.items[i].isLessThanFiftyQuality() &&
        this.items[i].isMediumSellIn()
      ) {
        this.items[i].increaseQuality();
      }

      if (
        this.items[i].isBackstagePass() &&
        this.items[i].isLessThanFiftyQuality() &&
        this.items[i].isLowSellIn()
      ) {
        this.items[i].increaseQuality();
        this.items[i].increaseQuality();
      }

      if (!this.items[i].isSulfuras()) {
        this.items[i].decreaseSellIn();
      }

      if (
        this.items[i].isNegativeSellIn() &&
        !this.items[i].isAgedBrie() &&
        !this.items[i].isBackstagePass() &&
        this.items[i].isPositiveQuality() &&
        !this.items[i].isSulfuras()
      ) {
        this.items[i].decreaseQuality();
      }

      if (
        this.items[i].isNegativeSellIn() &&
        !this.items[i].isAgedBrie() &&
        this.items[i].isBackstagePass()
      ) {
        this.items[i].quality = 0;
      }

      if (
        this.items[i].isNegativeSellIn() &&
        this.items[i].isAgedBrie() &&
        this.items[i].isLessThanFiftyQuality()
      ) {
        this.items[i].increaseQuality();
      }
    }

    return this.items;
  }
}
