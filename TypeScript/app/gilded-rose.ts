export class Item {
  name: string;
  sellIn: number;
  quality: number;

  constructor(name: string, sellIn: number, quality: number) {
    this.name = name;
    this.sellIn = sellIn;
    this.quality = quality;
  }
}

const isAgedBrie = (name: string) => name === "Aged Brie";
const isSulfuras = (name: string) => name === "Sulfuras, Hand of Ragnaros";
const isBackstagePass = (name: string) =>
  name === "Backstage passes to a TAFKAL80ETC concert";

const isPositiveQuality = (quality: number) => quality > 0;
const isLessThanFiftyQuality = (quality: number) => quality < 50;

const increaseQuality = (item: Item) => {
  item.quality = item.quality + 1;
};

const decreaseQuality = (item: Item) => {
  item.quality = item.quality - 1;
};

const isMediumSellIn = (sellIn: number) => sellIn < 11 && sellIn > 5;
const isLowSellIn = (sellIn: number) => sellIn < 6;
const isNegativeSellIn = (sellIn: number) => sellIn < 0;
const decreaseSellIn = (item: Item) => {
  item.sellIn = item.sellIn - 1;
};

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const isAgedBrieOrBackstagePass =
        isAgedBrie(this.items[i].name) || isBackstagePass(this.items[i].name);

      const shouldDecreaseQualityCondition1 =
        !isAgedBrieOrBackstagePass &&
        isPositiveQuality(this.items[i].quality) &&
        !isSulfuras(this.items[i].name);

      if (shouldDecreaseQualityCondition1) decreaseQuality(this.items[i]);

      if (
        isAgedBrieOrBackstagePass &&
        isLessThanFiftyQuality(this.items[i].quality)
      ) {
        increaseQuality(this.items[i]);
      }

      if (
        isAgedBrieOrBackstagePass &&
        isBackstagePass(this.items[i].name) &&
        isLessThanFiftyQuality(this.items[i].quality) &&
        isMediumSellIn(this.items[i].sellIn)
      ) {
        increaseQuality(this.items[i]);
      }

      if (
        isAgedBrieOrBackstagePass &&
        isBackstagePass(this.items[i].name) &&
        isLessThanFiftyQuality(this.items[i].quality) &&
        isLowSellIn(this.items[i].sellIn)
      ) {
        increaseQuality(this.items[i]);
        increaseQuality(this.items[i]);
      }

      if (!isSulfuras(this.items[i].name)) {
        decreaseSellIn(this.items[i]);
      }

      if (
        isNegativeSellIn(this.items[i].sellIn) &&
        !isAgedBrie(this.items[i].name) &&
        !isBackstagePass(this.items[i].name) &&
        isPositiveQuality(this.items[i].quality) &&
        !isSulfuras(this.items[i].name)
      ) {
        decreaseQuality(this.items[i]);
      }

      if (
        isNegativeSellIn(this.items[i].sellIn) &&
        !isAgedBrie(this.items[i].name) &&
        isBackstagePass(this.items[i].name)
      ) {
        this.items[i].quality = 0;
      }

      if (
        isNegativeSellIn(this.items[i].sellIn) &&
        isAgedBrie(this.items[i].name) &&
        isLessThanFiftyQuality(this.items[i].quality)
      ) {
        increaseQuality(this.items[i]);
      }
    }

    return this.items;
  }
}
