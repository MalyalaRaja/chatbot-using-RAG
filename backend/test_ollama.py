import ollama

print("Sending request...")

response = ollama.chat(
    model="llama3",
    messages=[
        {
            "role": "user",
            "content": "What is Artificial Intelligence?"
        }
    ]
)

print(response["message"]["content"])