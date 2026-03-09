from flask import Flask, request, jsonify
import requests
# import psycopg2
import os
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# In-memory store for demo purposes
customers = []


# GET /users route: fetches data from external API and returns as JSON
@app.route('/users', methods=['GET'])
def get_users():
	try:
		response = requests.get('https://jsonplaceholder.typicode.com/users', timeout=10)
		response.raise_for_status()
		users = response.json()
		return jsonify(users)
	except requests.RequestException as e:
		return jsonify({'error': str(e)}), 500


@app.route('/customers', methods=['GET'])
def get_customers():
	return jsonify(customers)


@app.route('/customers', methods=['POST'])
def add_customer():
	data = request.get_json() or {}
	name = data.get('name')
	age = data.get('age')
	email = data.get('email')
	phone = data.get('phone')
	try:
		age = int(age)
	except Exception:
		return jsonify({'error': 'age must be a number'}), 400

	if not name or not name.strip():
		return jsonify({'error': 'name is required'}), 400

	if not email or not str(email).strip():
		return jsonify({'error': 'email is required'}), 400

	if not phone or not str(phone).strip():
		return jsonify({'error': 'phone is required'}), 400

	cust = {'name': name.strip(), 'age': age, 'email': str(email).strip(), 'phone': str(phone).strip()}
	customers.append(cust)
	return jsonify(cust), 201



# PostgreSQL connection details (edit as needed)
# PG_HOST = os.environ.get('PG_HOST', 'localhost')
# PG_PORT = os.environ.get('PG_PORT', '5432')
# PG_USER = os.environ.get('PG_USER', 'postgres')
# PG_PASSWORD = os.environ.get('PG_PASSWORD', 'postgres')
# PG_DB = os.environ.get('PG_DB', 'myfirstproject')

@app.route('/create-database', methods=['POST'])
def create_database():
	data = request.get_json() or {}
	name = data.get('name')
	age = data.get('age')
	email = data.get('email')
	phone = data.get('phone')
	print(f"Received data - Name: {name}, Age: {age}, Email: {email}, Phone: {phone}")
	return jsonify({'message': 'Data received successfully'}), 200


if __name__ == '__main__':
	app.run(host='0.0.0.0', port=5000, debug=True)

