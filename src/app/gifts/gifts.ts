import { Component } from '@angular/core';

interface Gift {
  name: string;
  note: string;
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
      link: 'https://example.com',
    },
    {
      name: 'Sample gift: technical book',
      note: 'Placeholder. Name the title and edition.',
      link: 'https://example.com',
    },
    {
      name: 'Sample gift: board game',
      note: 'Placeholder. Without a link, the button is hidden.',
    },
  ];
}
