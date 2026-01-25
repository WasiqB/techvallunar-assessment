import requests
from assertpy import assert_that
import json

content_header = {
  'Content-Type': 'application/json'
}

def execute_request(url, method, headers, payload, status_code):
  merged_headers = get_merged_headers(headers)
  request_body = get_request_body(payload)
  response = requests.request(method, url, headers=merged_headers, data=request_body)
  assert_that(response.status_code).is_equal_to(status_code)
  return response

def get_request_body(payload):
  if payload is None:
    return None
  return json.dumps(payload)

def get_merged_headers(headers):
  if headers is None:
    return content_header
  return content_header | headers
