import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditplantComponent } from './editplant.component';

describe('EditplantComponent', () => {
  let component: EditplantComponent;
  let fixture: ComponentFixture<EditplantComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditplantComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditplantComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
