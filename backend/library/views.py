from django.http import JsonResponse
from .models import Book, Member, Loan
from django.views.decorators.csrf import csrf_exempt
import json

# Create your views here.
def book_list(request):
   books = list(Book.objects.values())
   return JsonResponse({'books': books})


@csrf_exempt
def borrow_book(request):
    if request.method != 'POST':
        return JsonResponse(
            {'error': 'Only POST requests are allowed.'},
            status=405
        )

    try:
        data = json.loads(request.body)
        member_id = data.get('member_id')
        book_id = data.get('book_id')
    except (json.JSONDecodeError, AttributeError):
        return JsonResponse(
            {'error': 'Invalid request data.'},
            status=400
        )

    if not member_id or not book_id:
        return JsonResponse(
            {'error': 'Member ID and book ID are required.'},
            status=400
        )

    try:
        member = Member.objects.get(id=member_id)
        book = Book.objects.get(id=book_id)
    except (Member.DoesNotExist, Book.DoesNotExist):
        return JsonResponse(
            {'error': 'Member or book not found.'},
            status=404
        )

    if not book.available:
        return JsonResponse(
            {'error': 'This book is currently unavailable.'},
            status=400
        )

    loan = Loan.objects.create(
        member=member,
        book=book
    )

    book.available = False
    book.save(update_fields=['available'])

    return JsonResponse(
        {
            'message': 'Book borrowed successfully.',
            'loan_id': loan.id,
            'book': book.title,
            'member': member.name
        },
        status=201
    )
