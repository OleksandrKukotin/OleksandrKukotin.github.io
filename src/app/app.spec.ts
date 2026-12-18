import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { App } from './app';
import { routes } from './app.routes';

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
    expect(page.textContent).toContain('Wanted');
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
