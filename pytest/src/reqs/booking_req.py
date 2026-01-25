from config import booking_url
from reqs.auth_req import get_token_header
from lib.request_lib import execute_request

def create_booking(payload):
    response = execute_request(f"{booking_url}", "POST", None, payload, 200)
    return response

def get_booking_by_id(booking_id, status_code):
    response = execute_request(f"{booking_url}/{booking_id}", "GET", None, None, status_code)
    return response

def update_booking_by_id(booking_id, payload):
    headers = get_token_header()
    response = execute_request(f"{booking_url}/{booking_id}", "PUT", headers, payload, 200)
    return response

def update_booking_by_id_without_auth(booking_id, payload, status_code):
    response = execute_request(f"{booking_url}/{booking_id}", "PUT", None, payload, status_code)
    return response

def delete_booking_by_id(booking_id, status_code):
    headers = get_token_header()
    response = execute_request(f"{booking_url}/{booking_id}", "DELETE", headers, None, status_code)
    return response
