import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GenresListComponent } from './genres-list-component';

describe('GenresListComponent', () => {
  let component: GenresListComponent;
  let fixture: ComponentFixture<GenresListComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GenresListComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(GenresListComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
