import pytest
from pydantic import ValidationError

from api.models import NotebookCreate, NotebookUpdate


def test_lesson_fields_are_trimmed_and_blank_becomes_none():
    notebook = NotebookCreate(name="n", course="  KO7135 ", lesson_date="")
    assert notebook.course == "KO7135"
    assert notebook.lesson_date is None


@pytest.mark.parametrize("value", ["15.10.2026", "2026-13-01", "20261015", "soon"])
def test_lesson_date_must_be_iso(value):
    with pytest.raises(ValidationError):
        NotebookCreate(name="n", lesson_date=value)


def test_update_only_marks_the_fields_that_were_sent():
    assert NotebookUpdate(name="n").model_fields_set == {"name"}
    cleared = NotebookUpdate(course="")
    assert "course" in cleared.model_fields_set and cleared.course is None
