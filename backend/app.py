from flask import Flask, request, jsonify
from flask_cors import CORS
from pymongo import MongoClient

app = Flask(__name__)
CORS(app)

# 🔥 MongoDB Connection
client = MongoClient("mongodb://localhost:27017/")
db = client["crm"]

customers_collection = db["customers"]
leads_collection = db["leads"]
deals_collection = db["deals"]
campaigns_collection = db["campaigns"]
tasks_collection = db["tasks"]

# ✅ Test connection
try:
    client.admin.command('ping')
    print("✅ MongoDB Connected Successfully")
except Exception as e:
    print("❌ MongoDB Error:", e)

# 🏠 Home
@app.route("/")
def home():
    return "🚀 Backend Running"

# ===========================
# 👥 CUSTOMERS
# ===========================

@app.route("/customers", methods=["GET"])
def get_customers():
    data = list(customers_collection.find({}, {"_id": 0}))
    return jsonify(data)

@app.route("/customers", methods=["POST"])
def add_customer():
    data = request.get_json()
    customers_collection.insert_one(data)
    return jsonify({"msg": "Customer added"})

# ===========================
# 📊 LEADS
# ===========================

@app.route("/leads", methods=["GET"])
def get_leads():
    data = list(leads_collection.find({}, {"_id": 0}))
    return jsonify(data)

@app.route("/leads", methods=["POST"])
def add_lead():
    data = request.get_json()
    leads_collection.insert_one(data)
    return jsonify({"msg": "Lead added"})

# ===========================
# 💼 DEALS
# ===========================

@app.route("/deals", methods=["GET"])
def get_deals():
    data = list(deals_collection.find({}, {"_id": 0}))
    return jsonify(data)

@app.route("/deals", methods=["POST"])
def add_deal():
    data = request.get_json()
    deals_collection.insert_one(data)
    return jsonify({"msg": "Deal added"})

@app.route("/deals/update", methods=["PUT"])
def update_deal():
    data = request.get_json()

    deals_collection.update_one(
        {"title": data.get("title")},
        {"$set": {
            "value": data.get("value"),
            "stage": data.get("stage")
        }}
    )

    return jsonify({"msg": "Deal updated"})

# ===========================
# 📢 CAMPAIGNS
# ===========================

@app.route("/campaigns", methods=["GET"])
def get_campaigns():
    data = list(campaigns_collection.find({}, {"_id": 0}))
    return jsonify(data)

@app.route("/campaigns", methods=["POST"])
def add_campaign():
    data = request.get_json()
    campaigns_collection.insert_one(data)
    return jsonify({"msg": "Campaign added"})

@app.route("/campaigns/update", methods=["PUT"])
def update_campaign():
    data = request.get_json()

    campaigns_collection.update_one(
        {"name": data.get("name")},
        {"$set": {
            "status": data.get("status"),
            "contacted": data.get("contacted")
        }}
    )

    return jsonify({"msg": "Campaign updated"})

# ===========================
# 🔔 TASKS / FOLLOW-UPS
# ===========================

@app.route("/tasks", methods=["GET"])
def get_tasks():
    try:
        data = list(tasks_collection.find({}, {"_id": 0}))
        return jsonify(data)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/tasks", methods=["POST"])
def add_task():
    try:
        data = request.get_json()
        print("📥 New Task:", data)

        tasks_collection.insert_one(data)
        return jsonify({"msg": "Task added"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# 🔄 UPDATE TASK (mark completed)
@app.route("/tasks/update", methods=["PUT"])
def update_task():
    try:
        data = request.get_json()

        tasks_collection.update_one(
            {
                "task": data.get("task"),
                "date": data.get("date"),
                "lead": data.get("lead"),
            },
            {"$set": {"status": "Completed"}},
        )

        return jsonify({"msg": "Task updated"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ❌ DELETE TASK (optional)
@app.route("/tasks/delete", methods=["DELETE"])
def delete_task():
    try:
        data = request.get_json()

        tasks_collection.delete_one({
            "task": data.get("task"),
            "date": data.get("date"),
            "lead": data.get("lead")
        })

        return jsonify({"msg": "Task deleted"})
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# ▶️ RUN
if __name__ == "__main__":
    app.run(debug=True)