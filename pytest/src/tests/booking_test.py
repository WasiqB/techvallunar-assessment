import pytest
from lib.data_lib import get_create_booking_test_data
from reqs.booking_req import *
from assertpy import assert_that

def _validate_booking_data(actual, expected):
    assert_that(actual["firstname"]).is_equal_to(expected["firstname"])
    assert_that(actual["lastname"]).is_equal_to(expected["lastname"])
    assert_that(actual["totalprice"]).is_equal_to(expected["totalprice"])
    assert_that(actual["depositpaid"]).is_equal_to(expected["depositpaid"])
    assert_that(actual["bookingdates"]["checkin"]).is_equal_to(expected["bookingdates"]["checkin"])
    assert_that(actual["bookingdates"]["checkout"]).is_equal_to(expected["bookingdates"]["checkout"])
    assert_that(actual["additionalneeds"]).is_equal_to(expected["additionalneeds"])

@pytest.fixture(scope="module", params=get_create_booking_test_data())
def booking_session(request):
    payload = request.param
    response = create_booking(payload)
    return response.json(), payload

def test_create_booking(booking_session):
    response, payload = booking_session
    assert_that(response).contains_key("bookingid")
    booking_id = response["bookingid"]
    
    get_response = get_booking_by_id(booking_id, 200).json()
    _validate_booking_data(get_response, payload)

def test_get_booking(booking_session):
    response, payload = booking_session
    booking_id = response["bookingid"]
    
    get_response = get_booking_by_id(booking_id, 200).json()
    _validate_booking_data(get_response, payload)

def test_update_booking(booking_session):
    response, payload = booking_session
    booking_id = response["bookingid"]
    
    updated_payload = payload.copy()
    updated_payload["firstname"] = f"Updated {payload['firstname']}"
    updated_payload["lastname"] = f"Updated {payload['lastname']}"
    
    update_response = update_booking_by_id(booking_id, updated_payload).json()
    _validate_booking_data(update_response, updated_payload)

def test_delete_booking(booking_session):
    response, _ = booking_session
    booking_id = response["bookingid"]
    
    delete_booking_by_id(booking_id, 201)
    get_booking_by_id(booking_id, 404)

def test_update_without_auth(booking_session):
    response, _ = booking_session
    booking_id = response["bookingid"]
    update_booking_by_id_without_auth(booking_id, {"firstname": "Updated"}, 403)

def test_non_existing_booking():
    get_booking_by_id(123456, 404)

def test_delete_with_invalid_id():
    delete_booking_by_id(123456, 405)
