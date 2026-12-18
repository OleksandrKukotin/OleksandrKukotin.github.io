import { Component } from '@angular/core';

type GiftStatus = 'Wanted' | 'Reserved' | 'Received';

interface Gift {
  name: string;
  note: string;
  status: GiftStatus;
  link?: string;
}

@Component({
  selector: 'app-gifts',
  templateUrl: './gifts.html'
})
export class Gifts {
  // Placeholder items — replace with real ones.
  gifts: Gift[] = [
    {
      name: 'Sample gift: mechanical keyboard',
      note: 'Placeholder. Describe the model, size or colour you want.',
      status: 'Wanted',
      link: 'https://example.com',
    },
    {
      name: 'Sample gift: technical book',
      note: 'Placeholder. Name the title and edition.',
      status: 'Reserved',
      link: 'https://example.com',
    },
    {
      name: 'Sample gift: board game',
      note: 'Placeholder. Without a link, the button is hidden.',
      status: 'Received',
    },
  ];
}
