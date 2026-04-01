from django.contrib import admin
from django.urls import path
from django.conf.urls.static import static
from root import settings

from app.views import IndexView, Mahsulotview, blog_list,BizhaqimizdaView, AloqaView, MessagiView, BlogdetailView


urlpatterns = [
 path('admin/', admin.site.urls),
path('', IndexView.as_view(), name='index'),
path('mahsulot/', Mahsulotview.as_view(), name='mahsulot'),
path('blog/', blog_list, name='blog'),
path('biz-haqimizda/', BizhaqimizdaView.as_view(), name='bizhaqimizda'),
path('aloqa/', AloqaView.as_view(), name='aloqa'),
path('messagi/', MessagiView.as_view(), name='messagi'),
path('blog-detail/', BlogdetailView.as_view(), name='blogdetail'),
              ] + static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)