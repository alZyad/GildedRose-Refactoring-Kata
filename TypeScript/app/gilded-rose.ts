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

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      if (
        !isAgedBrie(this.items[i].name) &&
        !isBackstagePass(this.items[i].name)
      ) {
        if (isPositiveQuality(this.items[i].quality)) {
          if (!isSulfuras(this.items[i].name)) {
            decreaseQuality(this.items[i]);
          }
        }
      } else {
        if (isLessThanFiftyQuality(this.items[i].quality)) {
          increaseQuality(this.items[i]);
          if (isBackstagePass(this.items[i].name)) {
            if (this.items[i].sellIn < 11) {
              if (isLessThanFiftyQuality(this.items[i].quality)) {
                increaseQuality(this.items[i]);
              }
            }
            if (this.items[i].sellIn < 6) {
              if (isLessThanFiftyQuality(this.items[i].quality)) {
                increaseQuality(this.items[i]);
              }
            }
          }
        }
      }
      if (!isSulfuras(this.items[i].name)) {
        this.items[i].sellIn = this.items[i].sellIn - 1;
      }
      if (this.items[i].sellIn < 0) {
        if (!isAgedBrie(this.items[i].name)) {
          if (!isBackstagePass(this.items[i].name)) {
            if (isPositiveQuality(this.items[i].quality)) {
              if (!isSulfuras(this.items[i].name)) {
                decreaseQuality(this.items[i]);
              }
            }
          } else {
            this.items[i].quality =
              this.items[i].quality - this.items[i].quality;
          }
        } else {
          if (isLessThanFiftyQuality(this.items[i].quality)) {
            increaseQuality(this.items[i]);
          }
        }
      }
    }

    return this.items;
  }
}
