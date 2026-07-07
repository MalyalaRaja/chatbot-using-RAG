from langchain_ollama import ChatOllama

print("Loading model...")

llm = ChatOllama(
    model="llama3:latest",
    base_url="http://127.0.0.1:11434",
)

print("Calling model...")

response = llm.invoke("Say Hello")

print("Done")

print(response.content)