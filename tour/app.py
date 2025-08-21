from flask import Flask, request, jsonify, render_template
import json
import os

app = Flask(__name__)

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/submit-form', methods=['POST'])
def submit_form():
    data = request.json
    with open('data/reservations.json', 'a') as f:
        json.dump(data, f)
        f.write('\n')
    return jsonify({'status': 'success', 'message': 'Form submitted successfully'})

@app.route('/subscribe', methods=['POST'])
def subscribe():
    data = request.json
    with open('data/newsletter.json', 'a') as f:
        json.dump(data, f)
        f.write('\n')
    return jsonify({'status': 'success', 'message': 'Subscribed successfully'})

if __name__ == '__main__':
    app.run(debug=True)
