import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';
import { Gifts } from './gifts/gifts';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter(routes)],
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
      { category: 'Devices', gifts: [{ name: 'Test lamp', category: 'Devices', note: '', status: 'Wanted' }] },
      { category: 'Clothes', gifts: [{ name: 'Test scarf', category: 'Clothes', note: '', status: 'Reserved' }] },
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

  it('should render the goals page', async () => {
    const harness = await RouterTestingHarness.create('/goals');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Goals');
  });

  it('should redirect unknown paths to the CV', async () => {
    const harness = await RouterTestingHarness.create('/nope');
    expect(harness.routeNativeElement?.querySelector('h1')?.textContent).toContain('Oleksandr Kukotin');
  });
});
