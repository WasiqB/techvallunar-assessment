from config import ping_url
from lib.request_lib import execute_request

def check_health():
  execute_request(ping_url, "GET", None, None, 201)
