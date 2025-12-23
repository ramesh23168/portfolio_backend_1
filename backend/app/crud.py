from sqlalchemy.orm import Session
from . import models, schemas


def create_contact(db: Session, contact: schemas.ContactCreate) -> models.Contact:
    db_obj = models.Contact(
        name=contact.name,
        email=contact.email,
        subject=contact.subject,
        message=contact.message
    )
    db.add(db_obj)
    db.commit()
    db.refresh(db_obj)
    return db_obj
