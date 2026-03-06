"""
Создаёт тестовые данные для проверки платформы.
Запуск: python manage.py seed_data
"""
from django.core.management.base import BaseCommand
from django.contrib.auth import get_user_model
from accounts.models import Role
from courses.models import Course, Module, Lesson
from tests_app.models import Test, Question, QuestionOption
from notifications.models import Announcement
from employees.models import EmployeeProfile
from monitoring.models import EmployeeProgress

User = get_user_model()


class Command(BaseCommand):
    help = "Создаёт курсы, тесты, объявления и тестовых пользователей"

    def handle(self, *args, **options):
        self.stdout.write("Создание ролей...")
        for name in [Role.RoleType.ADMIN, Role.RoleType.MENTOR, Role.RoleType.EMPLOYEE, Role.RoleType.EXECUTIVE]:
            Role.objects.get_or_create(name=name)

        admin_role = Role.objects.get(name=Role.RoleType.ADMIN)
        employee_role = Role.objects.get(name=Role.RoleType.EMPLOYEE)
        mentor_role = Role.objects.get(name=Role.RoleType.MENTOR)

        self.stdout.write("Создание тестовых пользователей...")
        admin, _ = User.objects.get_or_create(
            email="admin@company.com",
            defaults={
                "full_name": "Администратор",
                "role": admin_role,
                "department": "IT",
                "is_staff": True,
                "is_superuser": True,
            },
        )
        if not admin.check_password("admin123"):
            admin.set_password("admin123")
            admin.save()

        emp, _ = User.objects.get_or_create(
            email="employee@company.com",
            defaults={
                "full_name": "Иван Сотрудников",
                "role": employee_role,
                "department": "Продажи",
                "position": "Менеджер",
            },
        )
        if not emp.check_password("emp123"):
            emp.set_password("emp123")
            emp.save()

        mentor, _ = User.objects.get_or_create(
            email="mentor@company.com",
            defaults={
                "full_name": "Мария Ментор",
                "role": mentor_role,
                "department": "HR",
            },
        )
        if not mentor.check_password("mentor123"):
            mentor.set_password("mentor123")
            mentor.save()

        self.stdout.write("Создание курсов и уроков...")
        course, _ = Course.objects.get_or_create(
            title="Онбординг для новичков",
            defaults={
                "description": "Базовый курс для новых сотрудников",
                "target_role": employee_role,
            },
        )
        mod, _ = Module.objects.get_or_create(
            course=course,
            title="Модуль 1: Введение",
            defaults={"order": 1},
        )
        Lesson.objects.get_or_create(
            module=mod,
            title="Урок 1: Знакомство с компанией",
            defaults={"lesson_type": "text", "content": "Добро пожаловать!", "order": 1},
        )
        Lesson.objects.get_or_create(
            module=mod,
            title="Урок 2: Безопасность",
            defaults={"lesson_type": "text", "content": "Основы безопасности труда.", "order": 2},
        )

        self.stdout.write("Создание теста...")
        test, _ = Test.objects.get_or_create(
            title="Проверка знаний онбординга",
            course=course,
            defaults={
                "difficulty": "easy",
                "is_published": True,
                "created_by": admin,
            },
        )
        q, _ = Question.objects.get_or_create(
            test=test,
            text="Как называется первый модуль курса?",
            defaults={"explanation": "Модуль 1 — Введение", "order": 1},
        )
        if not q.options.exists():
            QuestionOption.objects.bulk_create([
                QuestionOption(question=q, text="Введение", is_correct=True),
                QuestionOption(question=q, text="Заключение", is_correct=False),
                QuestionOption(question=q, text="Практика", is_correct=False),
                QuestionOption(question=q, text="Экзамен", is_correct=False),
            ])
        test.question_count = test.questions.count()
        test.save(update_fields=["question_count"])

        self.stdout.write("Создание объявления...")
        Announcement.objects.get_or_create(
            title="Добро пожаловать в AI LMS!",
            defaults={
                "message": "Платформа готова к работе. Начните с курса онбординга.",
                "audience_type": "all",
                "created_by": admin,
            },
        )

        self.stdout.write(self.style.SUCCESS("Готово! Тестовые данные созданы."))
        self.stdout.write("")
        self.stdout.write("Логины для входа:")
        self.stdout.write("  admin@company.com / admin123  (админ)")
        self.stdout.write("  employee@company.com / emp123 (сотрудник)")
        self.stdout.write("  mentor@company.com / mentor123 (ментор)")
