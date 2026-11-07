FROM python

WORKDIR /app

COPY requirements.txt ./requirements.txt
RUN pip install -r requirements.txt -i https://mirrors.tuna.tsinghua.edu.cn/pypi/web/simple

COPY data_constraints ./data_constraints
COPY database_configuration ./database_configuration
COPY router ./router
COPY static ./static
COPY templates ./templates
COPY database.py ./database.py
COPY main.py ./main.py
COPY utils.py ./utils.py

CMD ["uvicorn", "main:app", "--host", "::", "--port", "8000"]

EXPOSE 8000