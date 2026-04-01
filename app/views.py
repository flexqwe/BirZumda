from django.shortcuts import render
from django.views.generic import TemplateView, FormView
from django.urls import reverse_lazy
from django.core.paginator import Paginator
from .models import Mahsulotlar
from .form import MessagiForm
from .models import Product


class Mahsulotview(TemplateView):
    template_name = 'mahsulotlar.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['products'] = Mahsulotlar.objects.all()
        # БЕЗ ЭТОЙ СТРОКИ ЦИКЛ В HTML НЕ СРАБОТАЕТ:
        context['star_range'] = range(1, 6)
        return context


def blog_list(request):

    posts_list = Mahsulotlar.objects.all().order_by('-id')


    paginator = Paginator(posts_list, 3)

    page_number = request.GET.get('page')
    page_obj = paginator.get_page(page_number)

    return render(request, 'blog.html', {'page_obj': page_obj})


class IndexView(TemplateView):
    template_name = 'index.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['products'] = Mahsulotlar.objects.all()[:6]
        return context



class Mahsulotview(TemplateView):
    template_name = 'mahsulotlar.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['products'] = Mahsulotlar.objects.all()
        return context



class BlogdetailView(TemplateView):
    template_name = 'blog-detail.html'

    def get_context_data(self, **kwargs):
        context = super().get_context_data(**kwargs)
        context['products'] = Mahsulotlar.objects.all()[:1]
        return context


class BizhaqimizdaView(TemplateView):
    template_name = 'biz-haqimizda.html'


class AloqaView(TemplateView):
    template_name = 'aloqa.html'


class MessagiView(FormView):
    form_class = MessagiForm
    success_url = reverse_lazy('index')