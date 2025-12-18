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

interface qualityStrategyBase {
  updateQuality(item: Item): void;
}

class SulfurasQualityStrategy implements qualityStrategyBase {
  updateQuality(item: Item): void {}
}

class AgedBrieQualityStrategy implements qualityStrategyBase {
  updateQuality(item: Item): void {
    if (item.isLessThanFiftyQuality()) item.increaseQuality();
    item.decreaseSellIn();
    if (item.isNegativeSellIn() && item.isLessThanFiftyQuality()) {
      item.increaseQuality();
    }
  }
}

class BackstagePassQualityStrategy implements qualityStrategyBase {
  updateQuality(item: Item): void {
    if (item.isLessThanFiftyQuality()) item.increaseQuality();
    if (item.isLessThanFiftyQuality() && item.isMediumSellIn()) {
      item.increaseQuality();
    }
    if (item.isLessThanFiftyQuality() && item.isLowSellIn()) {
      item.increaseQuality();
      item.increaseQuality();
    }
    item.decreaseSellIn();
    if (item.isNegativeSellIn()) {
      item.quality = 0;
    }
  }
}

class UnknownItemQualityStrategy implements qualityStrategyBase {
  updateQuality(item: Item): void {
    if (item.isPositiveQuality()) item.decreaseQuality();
    item.decreaseSellIn();
    if (item.isNegativeSellIn() && item.isPositiveQuality()) {
      item.decreaseQuality();
    }
  }
}

class qualityStrategyFactory {
  updateQuality: (item: Item) => void;

  constructor(item: Item) {
    switch (item.name) {
      case "Aged Brie":
        this.updateQuality = new AgedBrieQualityStrategy().updateQuality;
        break;
      case "Sulfuras, Hand of Ragnaros":
        this.updateQuality = new SulfurasQualityStrategy().updateQuality;
        break;
      case "Backstage passes to a TAFKAL80ETC concert":
        this.updateQuality = new BackstagePassQualityStrategy().updateQuality;
        break;
      default:
        this.updateQuality = new UnknownItemQualityStrategy().updateQuality;
        break;
    }
  }
}

export class GildedRose {
  items: Array<Item>;

  constructor(items = [] as Array<Item>) {
    this.items = items;
  }

  updateQuality() {
    for (let i = 0; i < this.items.length; i++) {
      const strategy = new qualityStrategyFactory(this.items[i]);
      strategy.updateQuality(this.items[i]);
    }

    return this.items;
  }
}
