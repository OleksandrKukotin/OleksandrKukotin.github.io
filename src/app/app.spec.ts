import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { Gifts } from './gifts/gifts';
import { Reservations } from './gifts/reservations';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        provideRouter(routes),
        // Keeps tests away from the real Firebase project.
        { provide: Reservations, useValue: { enabled: false, byGift: signal(new Map()), uid: signal(null), failed: signal(false) } },
      ],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the CV at the root path', async () => {
    const harness = await RouterTestingHarness.create('/');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Oleksandr Kukotin');
  });

  it('should render the gifts page', async () => {
    const harness = await RouterTestingHarness.create('/gifts');
    const page = harness.routeNativeElement!;
    expect(page.querySelector('h1')?.textContent).toContain('Gifts');
    expect(page.querySelectorAll('.card').length).toBeGreaterThan(0);
    const button = page.querySelector<HTMLAnchorElement>('a.btn');
    expect(button?.textContent).toContain('Where to find');
    expect(button?.target).toBe('_blank');
  });

  it('should show each gift under its category with its own status', () => {
    const fixture = TestBed.createComponent(Gifts);
    fixture.componentInstance.sections = [
      { category: 'Devices', gifts: [{ id: 'test-lamp', name: 'Test lamp', category: 'Devices', note: '', status: 'Wanted' }] },
      { category: 'Clothes', gifts: [{ id: 'test-scarf', name: 'Test scarf', category: 'Clothes', note: '', status: 'Reserved' }] },
    ];
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    const headings = Array.from(page.querySelectorAll('h2'), h => h.textContent?.trim());
    expect(headings).toEqual(['Devices', 'Clothes']);
    const cards = Array.from(page.querySelectorAll('.card'), card => card.textContent);
    expect(cards[0]).toContain('Test lamp');
    expect(cards[0]).toContain('Wanted');
    expect(cards[1]).toContain('Test scarf');
    expect(cards[1]).toContain('Reserved');
  });

  describe('gift reservations', () => {
    let byGift: ReturnType<typeof signal<ReadonlyMap<string, string>>>;
    let reserve: ReturnType<typeof vi.fn>;
    let cancel: ReturnType<typeof vi.fn>;
    let failed: ReturnType<typeof signal<boolean>>;

    beforeEach(() => {
      byGift = signal(new Map([['test-scarf', 'other-uid'], ['test-mug', 'my-uid'], ['test-book', 'my-uid']]));
      reserve = vi.fn(async (giftId: string) => byGift.update(m => new Map(m).set(giftId, 'my-uid')));
      cancel = vi.fn(async () => {});
      failed = signal(false);
      TestBed.overrideProvider(Reservations, {
        useValue: { enabled: true, byGift, uid: signal('my-uid'), failed, reserve, cancel },
      });
    });

    function render() {
      const fixture = TestBed.createComponent(Gifts);
      fixture.componentInstance.sections = [
        {
          category: 'Devices',
          gifts: [
            { id: 'test-lamp', name: 'Test lamp', category: 'Devices', note: '', status: 'Wanted' },
            { id: 'test-scarf', name: 'Test scarf', category: 'Devices', note: '', status: 'Wanted' },
            { id: 'test-mug', name: 'Test mug', category: 'Devices', note: '', status: 'Wanted' },
            { id: 'test-hat', name: 'Test hat', category: 'Devices', note: '', status: 'Received' },
            { id: 'test-book', name: 'Test book', category: 'Devices', note: '', status: 'Received' },
          ],
        },
      ];
      fixture.detectChanges();
      const cards = Array.from((fixture.nativeElement as HTMLElement).querySelectorAll<HTMLElement>('.card'));
      return { fixture, cards };
    }

    it('should only offer reserving gifts nobody has reserved', () => {
      const { cards } = render();
      const buttons = cards.map(card => card.querySelector('button')?.textContent?.trim());
      expect(buttons).toEqual(['Reserve', undefined, 'Cancel reservation', undefined, undefined]);
      expect(cards[1].textContent).toContain('Reserved');
      expect(cards[2].textContent).toContain('Reserved by you');
      expect(cards[3].textContent).toContain('Received');
    });

    it('should let a status set by hand win over the visitor\'s own reservation', () => {
      const { cards } = render();
      expect(cards[4].textContent).toContain('Received');
      expect(cards[4].textContent).not.toContain('Reserved by you');
    });

    it('should pause reserving when reservations can\'t be loaded', () => {
      failed.set(true);
      const { fixture, cards } = render();
      expect(cards.some(card => card.querySelector('button'))).toBe(false);
      expect((fixture.nativeElement as HTMLElement).textContent).toContain('Couldn\'t load reservations');
    });

    it('should reserve a gift and then offer to cancel it', async () => {
      const { fixture, cards } = render();
      cards[0].querySelector('button')!.click();
      await fixture.whenStable();
      expect(reserve).toHaveBeenCalledWith('test-lamp');
      expect(cards[0].textContent).toContain('Reserved by you');
      expect(cards[0].querySelector('button')?.textContent).toContain('Cancel reservation');
    });

    it('should cancel the visitor\'s own reservation', async () => {
      const { fixture, cards } = render();
      cards[2].querySelector('button')!.click();
      await fixture.whenStable();
      expect(cancel).toHaveBeenCalledWith('test-mug');
    });

    it('should explain when someone else reserved the gift first', async () => {
      reserve.mockRejectedValue({ code: 'permission-denied' });
      const { fixture, cards } = render();
      cards[0].querySelector('button')!.click();
      await fixture.whenStable();
      expect(cards[0].querySelector('.text-danger')?.textContent).toContain('someone may have just taken it');
    });

    it('should not blame other visitors for a connection problem', async () => {
      reserve.mockRejectedValue({ code: 'unavailable' });
      const { fixture, cards } = render();
      cards[0].querySelector('button')!.click();
      await fixture.whenStable();
      expect(cards[0].querySelector('.text-danger')?.textContent).toContain('check your connection');
    });
  });

  it('should render the goals page', async () => {
    const harness = await RouterTestingHarness.create('/goals');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Goals');
  });

  it('should redirect unknown paths to the CV', async () => {
    const harness = await RouterTestingHarness.create('/nope');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Oleksandr Kukotin');
  });
});
