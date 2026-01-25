from faker import Faker
from datetime import timedelta, datetime

def get_create_booking_data():
    fake = Faker()
    checkin_date = datetime.now()
    checkout_date = checkin_date + timedelta(days=1)
    create_booking_data = {
        "firstname": fake.first_name(),
        "lastname": fake.last_name(),
        "totalprice": fake.random_int(min=100, max=1000),
        "depositpaid": fake.boolean(chance_of_getting_true=50),
        "bookingdates": {
            "checkin": checkin_date.strftime("%Y-%m-%d"),
            "checkout": checkout_date.strftime("%Y-%m-%d")
        },
        "additionalneeds": fake.text(max_nb_chars=10)
    }
    return create_booking_data

def get_create_booking_test_data():
    return [
        (get_create_booking_data()),
        (get_create_booking_data()),
        (get_create_booking_data()),
    ]
