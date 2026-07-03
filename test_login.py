import requests

BASE_URL = "http://localhost:8000/api/"

def test_login(username, password):
    try:
        # Login
        login_url = f"{BASE_URL}accounts/login/"
        print(f"Testing login for {username}...")
        res = requests.post(login_url, json={"username": username, "password": password})
        print(f"Login status: {res.status_code}")
        if res.status_code != 200:
            print(f"Login failed: {res.text}")
            return
        
        data = res.json()
        access_token = data.get('access')
        print("Login successful, getting role...")
        
        # Get role
        role_url = f"{BASE_URL}accounts/role/"
        role_res = requests.get(role_url, headers={"Authorization": f"Bearer {access_token}"})
        print(f"Role status: {role_res.status_code}")
        print(f"Role response: {role_res.text}")
        
    except Exception as e:
        print(f"Error: {e}")

if __name__ == "__main__":
    # From previous check:
    # {'username': 'ashifausr2', 'role': 'USER'}
    # {'username': 'helanadmin', 'role': 'ADMIN'}
    # Try a known user if you know password, if not, I'll have to check if I can reset it.
    print("This script requires the server to be running and a known password.")
    # I'll just check if the server is up first.
    try:
        res = requests.get("http://localhost:8000/api/accounts/login/")
        print(f"Server check (GET login): {res.status_code} (Should be 405 Method Not Allowed)")
    except Exception as e:
        print(f"Server check failed: {e}")
