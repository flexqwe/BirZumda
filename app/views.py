from django.views.generic import TemplateView


class IndexView(TemplateView):
    template_name = 'index.html'
class Mahsulotview(TemplateView):
    template_name = 'mahsulotlar.html'
class SmartphoneView(TemplateView):
    template_name = 'smartphone.html'