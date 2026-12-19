import { Component } from '@angular/core';

type GiftStatus = 'Wanted' | 'Reserved' | 'Received';

// Display order of the sections on the page.
const categories = ['Fiction & poetry', 'Comics & manga', 'Non-fiction', 'Devices', 'Clothes'] as const;

type GiftCategory = (typeof categories)[number];

interface Gift {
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
      name: 'J.R.R. Tolkien books by Astrolabium',
      category: 'Fiction & poetry',
      note: 'Any title from the Astrolabium editions of Tolkien.',
      status: 'Wanted',
      link: 'https://astrolabium.com.ua/knygy_dg_r_r_tolkina',
    },
    {
      name: 'Kuroshitsuji (Black Butler) manga by Yana Toboso',
      category: 'Comics & manga',
      note: 'Mal\'opus edition, starting from volume 3.',
      status: 'Wanted',
      link: 'https://malopus.com.ua/yana-toboso/',
    },
    {
      name: 'Dnipro-M TJF-36 cordless air blower',
      category: 'Devices',
      note: 'Battery-powered blower from Dnipro-M.',
      status: 'Wanted',
      link: 'https://dnipro-m.ua/tovar/akumulyatorna-povitroduvka-tjf-36/',
    },
    {
      name: 'Fullmetal Alchemist manga by Hiromu Arakawa',
      category: 'Comics & manga',
      note: 'Nasha Idea edition, starting from volume 5.',
      status: 'Wanted',
      link: 'https://nashaidea.com/?pa_attr_series%5B0%5D=284',
    },
    {
      name: 'DODO Socks "Rusoriz" lifestyle socks',
      category: 'Clothes',
      note: 'Size 39-41.',
      status: 'Wanted',
      link: 'https://dodosocks.com/shop/rusoriz-lifestyle/',
    },
    {
      name: 'The Tales of Beedle the Bard, illustrated edition',
      category: 'Fiction & poetry',
      note: 'Large illustrated edition by A-BA-BA-HA-LA-MA-HA.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/kazky-barda-bidla-velyke-iliustrovane-vydannia',
    },
    {
      name: 'Harry Potter main series',
      category: 'Fiction & poetry',
      note: 'A-BA-BA-HA-LA-MA-HA edition. I have none of the books yet, so any volume works.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/harry-potter-main-cycle',
    },
    {
      name: 'Journey to Ixtlan: The Lessons of Don Juan by Carlos Castaneda',
      category: 'Fiction & poetry',
      note: 'Ukrainian edition.',
      status: 'Wanted',
      link: 'https://www.yakaboo.ua/ua/podorozh-v-ikstlan-uroki-dona-huana.html',
    },
    {
      name: 'Warhammer books',
      category: 'Fiction & poetry',
      note: 'Varvar Publishing Ukrainian editions. I already have The Infinite and The Divine, any other title works.',
      status: 'Wanted',
      link: 'https://varvarpublishing.com/shop/',
    },
    {
      name: 'Berserk manga by Kentaro Miura',
      category: 'Comics & manga',
      note: 'Nasha Idea Ukrainian edition, starting from volume 2.',
      status: 'Wanted',
      link: 'https://nashaidea.com/product-category/manga/?pa_attr_series%5B%5D=515',
    },
    {
      name: 'Algorithms to Live By by Brian Christian and Tom Griffiths',
      category: 'Non-fiction',
      note: 'Nash Format Ukrainian edition.',
      status: 'Wanted',
      link: 'https://nashformat.ua/products/zhyttya-za-algorytmamy.-yak-robyty-ratsionalnyj-vybir-709327',
    },
    {
      name: 'Grokking Algorithms by Aditya Bhargava',
      category: 'Non-fiction',
      note: 'Ukrainian edition.',
      status: 'Wanted',
      link: 'https://www.yakaboo.ua/ua/grokaemo-algoritmi.html',
    },
    {
      name: 'Introduction to Game Systems Design',
      category: 'Non-fiction',
      note: 'Fabula Ukrainian edition.',
      status: 'Wanted',
      link: 'https://fabulabook.com/info-vstup-do-dizainu-igrovix-sistem-10010512',
    },
    {
      name: 'Vasyl Symonenko poetry collection',
      category: 'Fiction & poetry',
      note: 'For example "Zadyvliaius u tvoi zinytsi" by A-BA-BA-HA-LA-MA-HA, or any other Symonenko collection.',
      status: 'Wanted',
      link: 'https://store.ababahalamaha.com.ua/zadyvliaius-u-tvoi-zinytsi',
    },
    {
      name: 'Keychron C3 Max wireless keyboard',
      category: 'Devices',
      note: 'Black, Super Red switches, Ukrainian layout (C3M-H1).',
      status: 'Wanted',
      link: 'https://telemart.ua/ua/products/keychron-c3-max-super-red-switch-wireless-c3m-h1-ua-black/',
    },
    {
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
}
