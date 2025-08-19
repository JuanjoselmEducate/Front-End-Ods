import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MigasDePan } from './migas-de-pan';

describe('MigasDePan', () => {
  let component: MigasDePan;
  let fixture: ComponentFixture<MigasDePan>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MigasDePan]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MigasDePan);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
