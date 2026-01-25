import json
import config
from lib.request_lib import execute_request
from assertpy import assert_that

def get_auth_token():
  payload = {
    "username": "admin",
    "password": "password123"
  }
  response = execute_request(config.auth_url, "POST", None, payload, 200).json()
  assert_that(response).contains_key("token")
  return response["token"]

def get_token_header():
  token = get_auth_token()
  headers = {
    'Cookie': f'token={token}'
  }
  return headers
