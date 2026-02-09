from flask import Flask, jsonify
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

@app.route('/eventos', methods=['GET'])
def eventos():
    return jsonify([
        {'id': 1, 'nome': 'Reunião de pais', 'data': '07 de fevereiro', 'estilo': 'Educacional', 'horario': 'Variavel'},
        {'id': 2, 'nome': 'Entrega de uniformes', 'data': '30 de janeiro', 'estilo': 'Educacional', 'horario': 'Variavel'},
        {'id': 3, 'nome': 'Copinha - 1 rodada', 'data': '05 de janeiro', 'estilo': 'Familia', 'horario': 'Noite'},
        {'id': 4, 'nome': 'Folia de reis', 'data': '06 de janeiro', 'estilo': 'Familia', 'horario': 'Noite'},
        {'id': 5, 'nome': 'Copinha - 2 rodada', 'data': '08 de janeiro', 'estilo': 'Familia', 'horario': 'Tarde'},
        {'id': 6, 'nome': 'Inscrições drama da paixão', 'data': '11 de janeiro', 'estilo': 'Educacional', 'horario': 'Manhã'},
        {'id': 7, 'nome': 'Copinha - 3 rodada', 'data': '11 de janeiro', 'estilo': 'Familia', 'horario': 'Manhã'},
        {'id': 8, 'nome': 'Copinha - 2 fase', 'data': '13 de janeiro', 'estilo': 'Familia', 'horario': 'Tarde'},
        {'id': 9, 'nome': 'Oficina de preservação digital', 'data': '15 de janeiro', 'estilo': 'Educacional', 'horario': 'Tarde'},
        {'id': 10, 'nome': 'Copinha - 3 fase', 'data': '15 de janeiro', 'estilo': 'Familia', 'horario': 'Tarde'}
    ])

if __name__ == '__main__':
    app.run(debug=True)
