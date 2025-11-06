# Instalar librería necesaria
!pip install fpdf

from fpdf import FPDF

# Crear el documento PDF
pdf = FPDF()
pdf.add_page()
pdf.set_auto_page_break(auto=True, margin=15)
pdf.set_font("Arial", size=12)

# Contenido del documento
texto = """
[PEGA AQUÍ TODO EL TEXTO DE LA INVESTIGACIÓN QUE TE DI ARRIBA]
"""

# Agregar texto al PDF
pdf.multi_cell(0, 10, texto)

# Guardar el archivo PDF
pdf.output("Empresas_Socialmente_Responsables.pdf")

print("✅ Archivo 'Empresas_Socialmente_Responsables.pdf' generado correctamente.")
