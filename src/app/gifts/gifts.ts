import { Component, inject, signal } from '@angular/core';
import { Reservations } from './reservations';

type GiftStatus = 'Wanted' | 'Reserved' | 'Received';

// Display order of the sections on the page.
const categories = ['Fiction & poetry', 'Comics & manga', 'Non-fiction', 'Devices', 'Clothes'] as const;

type GiftCategory = (typeof categories)[number];

interface Gift {
  // Firestore key for the gift's reservation, keep it stable when renaming the gift.
  id: string;
  name: string;
  category: GiftCategory;
  note: string;
  status: GiftStatus;
  link?: string;
}

@Component({
  selector: 'app-gifts',
  templateUrl: './gifts.html'
})
export class Gifts {
  gifts: Gift[] = [
    {
      id: 'tolkien-astrolabium',
      name: 'J.R.R. Tolkien books by Astrolabium',
      category: 'Fiction & poetry',
      note: 'Any title from the Astrolabium editions of Tolkien.',
      status: 'Wanted',
      link: 'https://astrolabium.com.ua/knygy_dg_r_r_tolkina',
    },
    {
      id: 'kuroshitsuji-manga',
      name: 'Kuroshitsuji (Black Butler) manga by Yana Toboso',
      category: 'Comics & manga',
      note: 'Mal\'opus edition. I have volumes 1-2.',
      status: 'Wanted',
      link: 'https://malopus.com.ua/yana-toboso/',
    },
    {
      id: 'dnipro-m-air-blower',
      name: 'Dnipro-M TJF-36 cordless air blower',
      category: 'Devices',
      note: 'Battery-powered blower from Dnipro-M.',
      status: 'Wanted',
      link: 'https://dnipro-m.ua/tovar/akumulyatorna-povitroduvka-tjf-36/',
    },
    {
      id: 'fullmetal-alchemist-manga',
      name: 'Fullmetal Alchemist manga by Hiromu Arakawa',
      category: 'Comics & manga',
      note: 'Nasha Idea edition. I have volumes 1-4.',
      status: 'Wanted',
      link: 'https://nashaidea.com/?pa_attr_series%5B0%5D=284',
    },
    {
      id: 'dodo-socks-rusoriz',
      name: 'DODO Socks "Rusoriz" lifestyle socks',
      category: 'Clothes',
      note: 'Size 39-41.',
      status: 'Wanted',
      link: 'https://dodosocks.com/shop/rusoriz-lifestyle/',
    },
    {
      id: 'beedle-the-bard',
      name: 'The Tales of Beedle the Bard, illustrated edition',
      category: 'Fiction & poetry',
      note: 'Large illustrated edition by A-BA-BA-HA-LA-MA-HA.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/kazky-barda-bidla-velyke-iliustrovane-vydannia',
    },
    {
      id: 'harry-potter-series',
      name: 'Harry Potter main series',
      category: 'Fiction & poetry',
      note: 'A-BA-BA-HA-LA-MA-HA edition. I have none of the books yet, so any volume works.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/harry-potter-main-cycle',
    },
    {
      id: 'journey-to-ixtlan',
      name: 'Journey to Ixtlan: The Lessons of Don Juan by Carlos Castaneda',
      category: 'Fiction & poetry',
      note: 'Ukrainian edition.',
      status: 'Wanted',
      link: 'https://www.yakaboo.ua/ua/podorozh-v-ikstlan-uroki-dona-huana.html',
    },
    {
      id: 'warhammer-books',
      name: 'Warhammer books',
      category: 'Fiction & poetry',
      note: 'Varvar Publishing Ukrainian editions. I already have The Infinite and The Divine, any other title works.',
      status: 'Wanted',
      link: 'https://varvarpublishing.com/shop/',
    },
    {
      id: 'berserk-manga',
      name: 'Berserk manga by Kentaro Miura',
      category: 'Comics & manga',
      note: 'Nasha Idea Ukrainian edition. I have volume 1.',
      status: 'Wanted',
      link: 'https://nashaidea.com/product-category/manga/?pa_attr_series%5B%5D=515',
    },
    {
      id: 'algorithms-to-live-by',
      name: 'Algorithms to Live By by Brian Christian and Tom Griffiths',
      category: 'Non-fiction',
      note: 'Nash Format Ukrainian edition.',
      status: 'Wanted',
      link: 'https://nashformat.ua/products/zhyttya-za-algorytmamy.-yak-robyty-ratsionalnyj-vybir-709327',
    },
    {
      id: 'grokking-algorithms',
      name: 'Grokking Algorithms by Aditya Bhargava',
      category: 'Non-fiction',
      note: 'Ukrainian edition.',
      status: 'Wanted',
      link: 'https://www.yakaboo.ua/ua/grokaemo-algoritmi.html',
    },
    {
      id: 'game-systems-design',
      name: 'Introduction to Game Systems Design',
      category: 'Non-fiction',
      note: 'Fabula Ukrainian edition.',
      status: 'Wanted',
      link: 'https://fabulabook.com/info-vstup-do-dizainu-igrovix-sistem-10010512',
    },
    {
      id: 'symonenko-poetry',
      name: 'Vasyl Symonenko poetry collection',
      category: 'Fiction & poetry',
      note: 'For example "Zadyvliaius u tvoi zinytsi" by A-BA-BA-HA-LA-MA-HA, or any other Symonenko collection.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/zadyvliaius-u-tvoi-zinytsi',
    },
    {
      id: 'keychron-c3-max',
      name: 'Keychron C3 Max wireless keyboard',
      category: 'Devices',
      note: 'Black, Super Red switches, Ukrainian layout (C3M-H1).',
      status: 'Wanted',
      link: 'https://telemart.ua/ua/products/keychron-c3-max-super-red-switch-wireless-c3m-h1-ua-black/',
    },
    {
      id: 'hator-quasar-3',
      name: 'HATOR Quasar 3 Wireless mouse',
      category: 'Devices',
      note: 'Black (HTM730).',
      status: 'Wanted',
      link: 'https://telemart.ua/ua/products/hator-quasar-3-wireless-htm730-black/',
    },
  ];

  sections = categories
    .map(category => ({ category, gifts: this.gifts.filter(gift => gift.category === category) }))
    .filter(section => section.gifts.length > 0);

  reservations = inject(Reservations);
  // Gift ids with a reserve/cancel request in flight, and the last failed request's message per gift.
  busy = signal<ReadonlySet<string>>(new Set());
  errors = signal<ReadonlyMap<string, string>>(new Map());

  // Status set by hand in the list wins over the shared reservations.
  status(gift: Gift): GiftStatus {
    if (gift.status !== 'Wanted') return gift.status;
    return this.reservations.byGift().has(gift.id) ? 'Reserved' : 'Wanted';
  }

  reservedByMe(gift: Gift): boolean {
    const uid = this.reservations.uid();
    return gift.status === 'Wanted' && uid !== null && this.reservations.byGift().get(gift.id) === uid;
  }

  reserve(gift: Gift): Promise<void> {
    return this.run(gift.id, () => this.reservations.reserve(gift.id), 'Couldn\'t reserve it, someone may have just taken it.');
  }

  cancel(gift: Gift): Promise<void> {
    return this.run(gift.id, () => this.reservations.cancel(gift.id));
  }

  // The rules answer permission-denied when the reservation already exists, anything else is a
  // connection or sign-in problem.
  private async run(giftId: string, request: () => Promise<void>, conflict?: string): Promise<void> {
    this.busy.update(busy => new Set(busy).add(giftId));
    this.errors.update(errors => without(errors, giftId));
    try {
      await request();
    } catch (error) {
      const message =
        conflict && (error as { code?: string }).code === 'permission-denied'
          ? conflict
          : 'Something went wrong, please check your connection and try again.';
      this.errors.update(errors => new Map(errors).set(giftId, message));
    } finally {
      this.busy.update(busy => {
        const next = new Set(busy);
        next.delete(giftId);
        return next;
      });
    }
  }
}

function without<V>(map: ReadonlyMap<string, V>, key: string): ReadonlyMap<string, V> {
  const next = new Map(map);
  next.delete(key);
  return next;
}
